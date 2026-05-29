import React, { useEffect, useState } from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Field, FieldLabel } from '../../components/ui/field'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Autocomplete, AutocompleteOption } from '../../components/ui/autocomplete'
import { ConfirmDialog } from '../../components/ui/confirm-dialog'
import { toast } from 'sonner'

export interface IssuedBook {
  id: string
  book_id: string
  mem_id: string
  book_name: string
  book_author: string
  member_name: string
  issue_date: string
  return_date: string | null
  isReturned: boolean
}

export default function IssuePage() {
  const [issuedBooks, setIssuedBooks] = useState<IssuedBook[]>([]);
  const [newIssue, setNewIssue] = useState({ book_id: "", mem_id: "", return_date: "" });
  
  const [bookSearch, setBookSearch] = useState("");
  const [memberSearch, setMemberSearch] = useState("");
  const [selectedBookName, setSelectedBookName] = useState("");
  const [selectedMemberName, setSelectedMemberName] = useState("");

  const [error, setError] = useState("");

  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean,
    title: string,
    description: string,
    action: () => void,
    variant: 'default' | 'destructive'
  }>({ isOpen: false, title: '', description: '', action: () => {}, variant: 'default' });

  const fetchIssuedBooks = async () => {
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/issued/all`);
      const data = await res.json();
      setIssuedBooks(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchIssuedBooks();
  }, []);

  const searchBooks = async (query: string): Promise<AutocompleteOption[]> => {
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/book/search?q=${query}`);
      if (!res.ok) throw new Error("Failed to search books");
      const data = await res.json();
      return data.filter((b: any) => b.status === true).map((b: any) => ({ 
        label: b.name, 
        value: b.id, 
        subLabel: `Author: ${b.auther} | ID: ${b.id}`, 
        data: b 
      }));
    } catch (err) {
      console.error(err);
      return [];
    }
  }

  const searchMembers = async (query: string): Promise<AutocompleteOption[]> => {
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/member/search?q=${query}`);
      if (!res.ok) throw new Error("Failed to search members");
      const data = await res.json();
      return data.map((m: any) => ({ 
        label: m.mem_name, 
        value: m.id, 
        subLabel: `Address: ${m.mem_addr} | ID: ${m.id}`, 
        data: m 
      }));
    } catch (err) {
      console.error(err);
      return [];
    }
  }

  const handleIssueBook = async () => {
    setError("");
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/issued/issue`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newIssue)
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to issue book");
      }
      setNewIssue({ book_id: "", mem_id: "", return_date: "" });
      setBookSearch("");
      setMemberSearch("");
      setSelectedBookName("");
      setSelectedMemberName("");
      fetchIssuedBooks();
    } catch (err: any) {
      setError(err.message);
    }
    setConfirmDialog(prev => ({ ...prev, isOpen: false }));
  };

  const confirmIssue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIssue.book_id || !newIssue.mem_id) {
       setError("Please select a book and a member from the suggestions.");
       return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "Issue Book",
      description: `Please confirm the following issue details:\n\nBook: ${selectedBookName}\nMember: ${selectedMemberName}\nReturn Date: ${newIssue.return_date || 'Not set'}`,
      action: handleIssueBook,
      variant: 'default'
    });
  }

  const handleReturnBook = async (id: string) => {
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/issued/return/${id}`, { method: "PUT" });
      if (res.ok) {
        fetchIssuedBooks();
        toast("Book returned successfully")
      }
    } catch (err) {
      console.error(err);
    }
    setConfirmDialog(prev => ({ ...prev, isOpen: false }));
  };

  const confirmReturn = (issue: IssuedBook) => {
    setConfirmDialog({
      isOpen: true,
      title: "Return Book",
      description: `Are you sure you want to mark "${issue.book_name}" as returned by ${issue.member_name}?`,
      action: () => handleReturnBook(issue.id),
      variant: 'default'
    });
  }

  return (
    <div className="container mx-auto py-10 space-y-8">
      <ConfirmDialog 
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        description={confirmDialog.description}
        onConfirm={confirmDialog.action}
        onCancel={() => setConfirmDialog(prev => ({ ...prev, isOpen: false }))}
        confirmVariant={confirmDialog.variant}
      />
      <div>
        <h1 className="text-2xl font-bold mb-6">Issued Book Management</h1>
        <p>Manage book issues and returns here.</p>
      </div>

      
        <CardHeader>
          <CardTitle>Issue a Book</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={confirmIssue} className="flex gap-4 items-end flex-wrap">
            <Field className="flex-1 min-w-[250px]">
              <FieldLabel>Search Book</FieldLabel>
              <Autocomplete 
                placeholder="Type book name..."
                value={bookSearch}
                onChange={setBookSearch}
                onSelect={(opt) => {
                  setNewIssue(prev => ({ ...prev, book_id: opt.value }));
                  setSelectedBookName(opt.label);
                }}
                fetchOptions={searchBooks}
              />
            </Field>
            <Field className="flex-1 min-w-[250px]">
              <FieldLabel>Search Member</FieldLabel>
              <Autocomplete 
                placeholder="Type member name..."
                value={memberSearch}
                onChange={setMemberSearch}
                onSelect={(opt) => {
                  setNewIssue(prev => ({ ...prev, mem_id: opt.value }));
                  setSelectedMemberName(opt.label);
                }}
                fetchOptions={searchMembers}
              />
            </Field>
            
            <Field className="flex-1 min-w-[200px]">
              <FieldLabel htmlFor="return_date">Return Date</FieldLabel>
              <Input 
                id="return_date" 
                value={newIssue.return_date} 
                onChange={(e) => setNewIssue({...newIssue, return_date: e.target.value})} 
                type="date"
              />
            </Field>
            <Button type="submit">Issue Book</Button>
          </form>
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </CardContent>
    

      <Card>
        <CardHeader>
          <CardTitle>Issued Books List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Book Name</TableHead>
                <TableHead>Member Name</TableHead>
                <TableHead>Issued Date</TableHead>
                <TableHead>Return Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {issuedBooks.map((issue) => (
                <TableRow key={issue.id}>
                  <TableCell>
                    {issue.book_name || "Unknown"}
                    <div className="text-xs text-gray-500 font-mono">{issue.book_id}</div>
                  </TableCell>
                  <TableCell>
                    {issue.member_name || "Unknown"}
                    <div className="text-xs text-gray-500 font-mono">{issue.mem_id}</div>
                  </TableCell>
                  <TableCell>{new Date(issue.issue_date).toLocaleDateString()}</TableCell>
                  <TableCell>{issue.return_date ? new Date(issue.return_date).toLocaleDateString() : "-"}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${issue.isReturned ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {issue.isReturned ? "Returned" : "Issued"}
                    </span>
                  </TableCell>
                  <TableCell>
                    {!issue.isReturned && (
                      <Button variant="outline" size="sm" onClick={() => confirmReturn(issue)}>
                        Mark Returned
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
              {issuedBooks.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-4">No issued books found.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
