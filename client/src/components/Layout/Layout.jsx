import { useState } from 'react';
import Sidebar from '../Sidebar/Sidebar';
import Header from '../Header/Header';
import MobileDrawer from './MobileDrawer';
import styles from './Layout.module.css';

const Layout = ({ children }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.mainContent}>
        <Header onMenuToggle={() => setDrawerOpen(prev => !prev)} />
        {children}
      </main>
      <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
};

export default Layout;
