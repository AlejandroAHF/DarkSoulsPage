import { useEffect, useState } from "react";
import style from "./navbar.module.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`${style.navbar} ${scrolled ? "scrolled" : ""}`}>
      <div className={style.navLogo}>DARK GAMES</div>

      <ul className={`${style.navLinks} ${open ? "open" : ""}`}>
        <li>DARK SOULS I</li>
        <li>DARK SOULS II</li>
        <li>DARK SOULS III</li>
        <li>ARMAS</li>
        <li>SPEEDRUNNERS</li>
      </ul>

      <div
        className={`${style.hamburger} ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}
