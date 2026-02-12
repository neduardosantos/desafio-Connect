import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../../assets/logo.png';
import FotoDoPerfil from '../../assets/perfil.jpeg';
import styles from './NavBar.module.scss';

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const menuItems = [
    { path: '/', label: 'Início' },
    { path: '/acoes', label: 'Ações da Connect' },
    { path: '/quem-somos', label: 'Quem Somos' }
  ];

  return (
    <nav className={styles.navbar}>
      <div className={styles.navbarContainer}>
        <Link to="/" className={styles.logoContainer}>
          <img className={styles.logo} src={Logo} alt="Logo Connect" />
          <span className={styles.logoText}>Connect</span>
        </Link>

        {/* Botão do menu hambúrguer (mobile) */}
        <button 
          className={`${styles.menuToggle} ${menuOpen ? styles.active : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Menu de navegação */}
        <ul className={`${styles.navMenu} ${menuOpen ? styles.active : ''}`}>
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link 
                to={item.path}
                className={`${styles.navLink} ${isActive(item.path) ? styles.activeLink : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Foto de perfil */}
        <Link 
          to="/perfil" 
          className={styles.profileLink}
          onClick={() => setMenuOpen(false)}
        >
          <img 
            className={styles.profileImage} 
            src={FotoDoPerfil} 
            alt="Foto do perfil" 
          />
        </Link>
      </div>
    </nav>
  );
}

export default NavBar;
