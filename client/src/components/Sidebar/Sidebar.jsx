import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.css";

const navItems = [
  { name: "Dashboard", icon: "grid_view", path: "/" },
  { name: "Upload Content", icon: "cloud_upload", path: "/upload" },
  { name: "Results Viewer", icon: "auto_awesome", path: "/results" },
  { name: "Practice Quizzes", icon: "quiz", path: "/practice" },
  { name: "History Vault", icon: "history", path: "/history" }, // No component yet, will go to 404
  { name: "Analytics", icon: "bar_chart", path: "/analytics" },
];

const Sidebar = () => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarHeader}>
        <div className={styles.logoBox}>
          <span
            className="material-symbols-rounded filled"
            style={{ color: "white" }}
          >
            auto_awesome
          </span>
        </div>
        <div className={styles.logoText}>
          <h2>StudyAI</h2>
        </div>
      </div>

      <div className={styles.menuSection}>
        <span className={styles.sectionTitle}>MAIN MENU</span>
        <nav className={styles.sidebarNav}>
          <ul>
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink 
                  to={item.path} 
                  className={({ isActive }) => 
                    `${styles.navItem} ${isActive ? styles.active : ""}`
                  }
                >
                  <span className={`material-symbols-rounded ${styles.icon}`}>
                    {item.icon}
                  </span>
                  <span className={styles.label}>{item.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className={styles.sidebarFooter}>
        <button
          className={`${styles.btnPrimary} ${styles.fullWidth} ${styles.sessionBtn}`}
        >
          <span className="material-symbols-rounded">add</span>
          New Study Session
        </button>

        <ul className={styles.footerLinks}>
          <li className={styles.navItem}>
            <span className={`material-symbols-rounded ${styles.icon}`}>
              settings
            </span>
            <span className={styles.label}>Settings</span>
          </li>
          <li className={styles.navItem}>
            <span className={`material-symbols-rounded ${styles.icon}`}>
              help
            </span>
            <span className={styles.label}>Support</span>
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
