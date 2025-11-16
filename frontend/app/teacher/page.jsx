"use client"
import Content from '@/components/teacher/Content';
import Sidebar from '@/components/teacher/Sidebar';

function AdminDashboard() {

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Sidebar */}
      <Sidebar />
      {/* Main Content */}
      <Content />
    </div>
  );
}

export default AdminDashboard;