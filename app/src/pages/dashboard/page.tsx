import { Card } from '../../components/ui/card';
import React, { useEffect, useState } from 'react'

export default function DashboardPage() {
  const [stats, setStats] = useState({ totalBooks: 0, totalMembers: 0, totalIssued: 0 });

  useEffect(() => {
    fetch(`${process.env.REACT_APP_BACKEND_URL}/dashboard/stats`)
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-2xl font-bold mb-6">Welcome to Library Management System</h1>
      <h2 className="text-xl font-semibold mb-6">Dashboard</h2>
      <p className="mb-6">Manage your library overview here</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-medium text-gray-500">Total Books</h3>
          <p className="text-3xl font-bold">{stats.totalBooks}</p>
        </Card>
        
        <Card className="p-6">
          <h3 className="text-lg font-medium text-gray-500">Total Members</h3>
          <p className="text-3xl font-bold">{stats.totalMembers}</p>
        </Card>
        
        <Card className="p-6">
          <h3 className="text-lg font-medium text-gray-500">Total Issued Books</h3>
          <p className="text-3xl font-bold">{stats.totalIssued}</p>
        </Card>
      </div>
    </div>
  );
}
