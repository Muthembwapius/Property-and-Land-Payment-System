import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const navItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Users", path: "/users" },
    { name: "Payments", path: "/payments" },
    { name: "Reports", path: "/reports" },
  ];

  return (
    <div className="w-64 bg-blue-900 h-screen text-white flex flex-col p-5">
      <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>
      {navItems.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          className={({ isActive }) =>
            `block py-2 px-4 rounded hover:bg-blue-700 ${
              isActive ? "bg-blue-700" : ""
            }`
          }
        >
          {item.name}
        </NavLink>
      ))}
    </div>
  );
};

export default Sidebar;
