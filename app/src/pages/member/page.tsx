import React, { useEffect, useState } from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Field, FieldLabel } from '../../components/ui/field'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { ConfirmDialog } from '../../components/ui/confirm-dialog'
import { Autocomplete, AutocompleteOption } from '../../components/ui/autocomplete'
import { toast } from 'sonner'

export interface Member {
  id: string
  mem_name: string
  mem_addr: string
}

export default function MemberPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [newMember, setNewMember] = useState({ mem_name: "", mem_addr: "" });
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [searchVal, setSearchVal] = useState("");
  
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean,
    title: string,
    description: string,
    action: () => void,
    variant: 'default' | 'destructive'
  }>({ isOpen: false, title: '', description: '', action: () => {}, variant: 'default' });

  const fetchMembers = async (query = "") => {
    try {
      const url = query ? `${process.env.REACT_APP_BACKEND_URL}/member/search?q=${query}` : `${process.env.REACT_APP_BACKEND_URL}/member/all`;
      const res = await fetch(url);
      const data = await res.json();
      setMembers(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const searchMembers = async (query: string): Promise<AutocompleteOption[]> => {
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/member/search?q=${query}`);
      if (!res.ok) throw new Error("Failed to search members");
      const data: Member[] = await res.json();
      return data.map(m => ({ label: m.mem_name, value: m.id, subLabel: `ID: ${m.id} | Addr: ${m.mem_addr}`, data: m }));
    } catch (err) {
      console.error(err);
      return [];
    }
  }

  const handleAddMember = async () => {
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/member`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMember)
      });
      if (res.ok) {
        setNewMember({ mem_name: "", mem_addr: "" });
        fetchMembers();
        toast("Member added successfully")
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
      title: "Add Member",
      description: `Are you sure you want to add member ${newMember.mem_name}?`,
      action: handleAddMember,
      variant: 'default'
    });
  }

  const handleUpdateMember = async () => {
    if (!editingMember) return;
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/member/update/${editingMember.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingMember)
      });
      if (res.ok) {
        setEditingMember(null);
        fetchMembers();
        toast("Member updated successfully")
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
      title: "Update Member",
      description: `Are you sure you want to update member ${editingMember?.mem_name}?`,
      action: handleUpdateMember,
      variant: 'default'
    });
  }

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/member/delete/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchMembers();
        toast("Member deleted successfully")
      }
    } catch (err) {
      console.error(err);
    }
    setConfirmDialog(prev => ({ ...prev, isOpen: false }));
  };

  const confirmDelete = (member: Member) => {
    setConfirmDialog({
      isOpen: true,
      title: "Delete Member",
      description: `Are you sure you want to delete member ${member.mem_name}? This action cannot be undone.`,
      action: () => handleDelete(member.id),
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
        <h1 className="text-2xl font-bold mb-6">Members Management</h1>
        <p>Manage your library members here.</p>
      </div>
      

<CardTitle>Search Members</CardTitle>
<div className="w-full max-w-md">
             <Autocomplete 
                placeholder="Search by member name or ID..."
                value={searchVal}
                onChange={(val) => {
                  setSearchVal(val);
                  if (val.trim() === '') fetchMembers();
                }}
                onSelect={(opt) => {
                  setMembers([opt.data]);
                }}
                fetchOptions={searchMembers}
             />
           </div>

      <Card>
        <CardHeader>
          <CardTitle>{editingMember ? "Edit Member" : "Add New Member"}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={editingMember ? confirmUpdate : confirmAdd} className="flex gap-4 items-end">
            <Field className="flex-1">
              <FieldLabel htmlFor="mem_name">Member Name</FieldLabel>
              <Input 
                id="mem_name" 
                value={editingMember ? editingMember.mem_name : newMember.mem_name} 
                onChange={(e) => editingMember 
                  ? setEditingMember({...editingMember, mem_name: e.target.value})
                  : setNewMember({...newMember, mem_name: e.target.value})} 
                required 
              />
            </Field>
            <Field className="flex-1">
              <FieldLabel htmlFor="mem_addr">Address</FieldLabel>
              <Input 
                id="mem_addr" 
                value={editingMember ? editingMember.mem_addr : newMember.mem_addr} 
                onChange={(e) => editingMember
                  ? setEditingMember({...editingMember, mem_addr: e.target.value})
                  : setNewMember({...newMember, mem_addr: e.target.value})} 
                required 
              />
            </Field>
            <div className="flex gap-2">
               <Button type="submit">{editingMember ? "Update" : "Add Member"}</Button>
               {editingMember && <Button type="button" variant="outline" onClick={() => setEditingMember(null)}>Cancel</Button>}
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Members List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Address</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {members.map((member) => (
                <TableRow key={member.id}>
                  <TableCell className="font-mono text-xs">{member.id}</TableCell>
                  <TableCell>{member.mem_name}</TableCell>
                  <TableCell>{member.mem_addr}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => setEditingMember(member)}>Edit</Button>
                      <Button variant="destructive" size="sm" onClick={() => confirmDelete(member)}>Delete</Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {members.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-4">No members found.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}