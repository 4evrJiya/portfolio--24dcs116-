import { useState } from "react";
import { Link } from "react-router-dom";


const LINKS = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

function Navbar({ name }) {
  const [open, setOpen] = useState(false);

  const handleLinkClick = () => setOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo">
  {name}
  <span>.</span>
</Link>

        <ul className="navbar__links">
          {LINKS.map((link) => (
            <li key={link.to}>
  <Link to={link.to}>{link.label}</Link>
</li>
          ))}
        </ul>

        <button
          className="navbar__toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>
      </div>

      {open && (
        <div className="navbar__mobile">
          {LINKS.map((link) => (
           <Link
  key={link.to}
  to={link.to}
  onClick={handleLinkClick}
>
  {link.label}
</Link>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;