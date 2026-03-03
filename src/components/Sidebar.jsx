import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const { pathname } = useLocation();
  const active = (path) => pathname === path ? "bg-primary text-white" : "";

  return (
    <div className="bg-dark text-white p-3" style={{ width: 220, minHeight: "100vh" }}>
      <h4 className="text-center mb-4">Admin Panel</h4>
      <ul className="nav flex-column gap-2">
        <li className={`nav-item p-2 rounded ${active("/")}`}>
          <Link className="text-white text-decoration-none" to="/">Dashboard</Link>
        </li>
        <li className={`nav-item p-2 rounded ${active("/categories")}`}>
          <Link className="text-white text-decoration-none" to="/categories">Categories</Link>
        </li>
        <li className={`nav-item p-2 rounded ${active("/subcategories")}`}>
          <Link className="text-white text-decoration-none" to="/subcategories">Sub Categories</Link>
        </li>
        <li className={`nav-item p-2 rounded ${active("/products")}`}>
          <Link className="text-white text-decoration-none" to="/products">products</Link>
        </li>
      </ul>
    </div>
  );
}
