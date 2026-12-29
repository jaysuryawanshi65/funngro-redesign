import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isTeen = location.pathname === "/teen";

  const navLinks = [
    { name: "Companies", path: "/" },
    { name: "Teens", path: "/teen" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-gray-100">
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-10 h-[76px] flex items-center justify-between">
        <Link
          to="/"
          className="shrink-0 text-3xl font-black tracking-tight text-green-600"
        >
          funngro<span className="text-gray-900">.</span>
        </Link>

        <div className="hidden md:flex items-center gap-10 font-medium text-gray-600">
          {navLinks.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`transition-colors ${
                location.pathname === item.path
                  ? "text-green-600"
                  : "hover:text-green-600"
              }`}
            >
              {item.name}
            </Link>
          ))}

          <a
            href="/#how-it-works"
            className="hover:text-green-600 transition-colors"
          >
            How it works
          </a>
        </div>

        <Link
          to="/teen"
          className="hidden md:inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-semibold transition-all hover:shadow-lg hover:shadow-green-500/20"
        >
          Get Started <ArrowUpRight size={18} />
        </Link>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-gray-800"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-6 flex flex-col gap-6 shadow-lg">
          <Link onClick={() => setMenuOpen(false)} to="/">
            Companies
          </Link>
          <Link onClick={() => setMenuOpen(false)} to="/teen">
            Teens
          </Link>
          <a onClick={() => setMenuOpen(false)} href="/#how-it-works">
            How it works
          </a>

          <Link
            onClick={() => setMenuOpen(false)}
            to="/teen"
            className="bg-green-500 text-white text-center py-3 rounded-full font-bold"
          >
            Get Started
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
