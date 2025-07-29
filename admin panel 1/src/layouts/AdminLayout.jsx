import { Link, Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-64 bg-white shadow-md">
        <div className="p-4 text-lg font-bold text-center border-b">Admin Panel</div>
        <nav className="mt-4 flex flex-col space-y-2 px-4">
          <Link to="/">Dashboard</Link>
          <Link to="/purchases">Purchases</Link>
          <Link to="/landlist">Land List</Link>
        </nav>
      </aside>

      <main className="flex-1 p-6 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
