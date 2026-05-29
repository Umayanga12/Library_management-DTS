import { Link } from "react-router-dom";
import {
  Book,
  LayoutDashboard,
  Users,
  BookOpenCheck,
  LogOut,
} from "lucide-react";

export default function SideNavbar() {
  return (
    <div className="w-64 bg-slate-900 text-white min-h-screen p-4 flex flex-col">
      <div className="text-2xl font-bold mb-8 text-center mt-4">
        Library Admin
      </div>
      <nav className="flex-1">
        <ul className="space-y-2">
          <li>
            <Link
              to="/dashboard"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <LayoutDashboard size={20} />
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              to="/books"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <Book size={20} />
              Books
            </Link>
          </li>
          <li>
            <Link
              to="/members"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <Users size={20} />
              Members
            </Link>
          </li>
          <li>
            <Link
              to="/issued"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <BookOpenCheck size={20} />
              Issued Books
            </Link>
          </li>
          <div className="h-28"></div>
          <div className="h-28"></div>
          <div className="h-28"></div>
          <div className="h-28"></div>

          <li>
            <Link
              to="/"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <LogOut size={20} />
              Logout
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
