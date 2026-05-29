import React, { useEffect, useState } from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Field, FieldLabel } from '../../components/ui/field'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { ConfirmDialog } from '../../components/ui/confirm-dialog'
import { Autocomplete, AutocompleteOption } from '../../components/ui/autocomplete'
import { toast } from 'sonner'

export interface Book {
  id: string
  name: string
  auther: string
  status: boolean
}

export default function BookPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [newBook, setNewBook] = useState({ name: "", auther: "" });
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [searchVal, setSearchVal] = useState("");

  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean,
    title: string,
    description: string,
    action: () => void,
    variant: 'default' | 'destructive'
  }>({ isOpen: false, title: '', description: '', action: () => {}, variant: 'default' });

  const fetchBooks = async (query = "") => {
    try {
      const url = query ? `${process.env.REACT_APP_BACKEND_URL}/book/search?q=${query}` : `${process.env.REACT_APP_BACKEND_URL}/book/all`;
      const res = await fetch(url);
      const data = await res.json();
      setBooks(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const searchBooks = async (query: string): Promise<AutocompleteOption[]> => {
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/book/search?q=${query}`);
      if (!res.ok) throw new Error("Failed to search books");
      const data: Book[] = await res.json();
      return data.map(b => ({ label: b.name, value: b.id, subLabel: `Author: ${b.auther} | ID: ${b.id}`, data: b }));
    } catch (err) {
      console.error(err);
      return [];
    }
  }

  const handleAddBook = async () => {
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/book`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newBook)
      });
      if (res.ok) {
        setNewBook({ name: "", auther: "" });
        fetchBooks();
        toast("Book added successfully")
      }
    } catch (err) {
      console.error(err);
    }
    setConfirmDialog(prev => ({ ...prev, isOpen: false }));
  };

  const confirmAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmDialog({
      isOpen: true,
      title: "Add Book",
      description: `Are you sure you want to add book "${newBook.name}"?`,
      action: handleAddBook,
      variant: 'default'
    });
  }

  const handleUpdateBook = async () => {
    if (!editingBook) return;
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/book/update/${editingBook.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingBook)
      });
      if (res.ok) {
        setEditingBook(null);
        fetchBooks();
        toast("Book updated successfully")
      }
    } catch (err) {
      console.error(err);
    }
    setConfirmDialog(prev => ({ ...prev, isOpen: false }));
  };

  const confirmUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmDialog({
      isOpen: true,
      title: "Update Book",
      description: `Are you sure you want to update book "${editingBook?.name}"?`,
      action: handleUpdateBook,
      variant: 'default'
    });
  }

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/book/delete/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast("Book deleted successfully")
        fetchBooks();
      }
    } catch (err) {
      console.error(err);
    }
    setConfirmDialog(prev => ({ ...prev, isOpen: false }));
  };

  const confirmDelete = (book: Book) => {
    setConfirmDialog({
      isOpen: true,
      title: "Delete Book",
      description: `Are you sure you want to delete book "${book.name}"? This action cannot be undone.`,
      action: () => handleDelete(book.id),
      variant: 'destructive'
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
        <h1 className="text-2xl font-bold mb-6">Book Management</h1>
        <p>Manage your library books here.</p>
      </div>

      
        <CardHeader>
          <CardTitle>Search Books</CardTitle>
        </CardHeader>
        <CardContent>
           <div className="w-full max-w-md">
             <Autocomplete 
                placeholder="Search by book name or author..."
                value={searchVal}
                onChange={(val) => {
                  setSearchVal(val);
                  if (val.trim() === '') fetchBooks();
                }}
                onSelect={(opt) => {
                  setBooks([opt.data]);
                }}
                fetchOptions={searchBooks}
             />
           </div>
        </CardContent>

      <Card>
        <CardHeader>
          <CardTitle>{editingBook ? "Edit Book" : "Add New Book"}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={editingBook ? confirmUpdate : confirmAdd} className="flex gap-4 items-end">
            <Field className="flex-1">
              <FieldLabel htmlFor="name">Book Name</FieldLabel>
              <Input 
                id="name" 
                value={editingBook ? editingBook.name : newBook.name} 
                onChange={(e) => editingBook 
                  ? setEditingBook({...editingBook, name: e.target.value})
                  : setNewBook({...newBook, name: e.target.value})} 
                required 
              />
            </Field>
            <Field className="flex-1">
              <FieldLabel htmlFor="auther">Author</FieldLabel>
              <Input 
                id="auther" 
                value={editingBook ? editingBook.auther : newBook.auther} 
                onChange={(e) => editingBook
                  ? setEditingBook({...editingBook, auther: e.target.value})
                  : setNewBook({...newBook, auther: e.target.value})} 
                required 
              />
            </Field>
            <div className="flex gap-2">
               <Button type="submit">{editingBook ? "Update" : "Add Book"}</Button>
               {editingBook && <Button type="button" variant="outline" onClick={() => setEditingBook(null)}>Cancel</Button>}
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Books List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Book Name</TableHead>
                <TableHead>Book Author</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {books.map((book) => (
                <TableRow key={book.id}>
                  <TableCell>{book.name}</TableCell>
                  <TableCell>{book.auther}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${book.status ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {book.status ? "Available" : "Issued"}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => setEditingBook(book)}>Edit</Button>
                      <Button variant="destructive" size="sm" onClick={() => confirmDelete(book)}>Delete</Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {books.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-4">No books found.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
