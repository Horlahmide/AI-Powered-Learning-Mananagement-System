import { useState, useEffect } from "react";
import styles from "./Header.module.css";

const Header = ({
  placeholder = "Search your study materials...",
  showAvatar = true,
  onMenuToggle,
}) => {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light");
  };

  return (
    <header className={styles.header}>
      <div className={styles.mobileLeft}>
        <button className={styles.menuBtn} onClick={onMenuToggle}>
          <span className="material-symbols-rounded">menu</span>
        </button>
        <h1 className={styles.mobileTitle}>Dashboard</h1>
      </div>

      <div className={`${styles.searchBar} ${styles.hideOnMobile}`}>
        <span className={`material-symbols-rounded ${styles.icon}`}>
          search
        </span>
        <input type="text" placeholder={placeholder} />
      </div>

      <div className={styles.headerActions}>
        <button className={styles.iconBtn}>
          <span className="material-symbols-rounded filled">notifications</span>
        </button>
        <button 
          className={`${styles.iconBtn} ${styles.hideOnMobile}`}
          onClick={toggleTheme}
        >
          <span className="material-symbols-rounded filled">
            {theme === "light" ? "dark_mode" : "light_mode"}
          </span>
        </button>
        <button className={`${styles.btnUpgrade} ${styles.hideOnMobile}`}>
          Upgrade
        </button>
        {showAvatar && (
          <div className={styles.avatar}>
            <img src="https://i.pravatar.cc/150?img=11" alt="User Avatar" />
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
