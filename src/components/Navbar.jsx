// import { useState } from 'react';
// import { useTranslation } from 'react-i18next';
// import { Search, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react';
// import './Navbar.scss';

// const Navbar = () => {
// const { t, i18n } = useTranslation();
// const [menuOpen, setMenuOpen] = useState(false);

// // const changeLanguage = (event) => {
// // i18n.changeLanguage(event.target.value);
// // };

// const changeLanguage = (event) => {
// i18n.changeLanguage(event.target.value);
// setMenuOpen(false);
// };

// return (
// // GameZone
// <header className='navbar'>
//   <div className='navbar-container'>

//     {/* Logo */}
//     <a href='/' className='navbar-logo'>
//       <ShoppingBag size={25} />
//       <span>GameZone</span>
//     </a>

//     {/* Search */}
//     <div className='navbar-search'>
//       <Search size={19} />
//       <input
//         type='text'
//         placeholder={t('searchPlaceholder')}
//         aria-label={t('searchPlaceholder')}
//       />
//     </div>

//     {/* Navigation */}
//     <nav className={`navbar-links ${menuOpen ? 'active' : ''}`}>
//       <a href='#games' onClick={() => setMenuOpen(false)}>{t('games')}</a>
//       <a href='#deals' onClick={() => setMenuOpen(false)}>{t('deals')}</a>
//       <a href='#platforms' onClick={() => setMenuOpen(false)}>{t('platforms')}</a>
//     </nav>

//     {/* Actions */}
//     <div className='navbar-actions'>
      

//     {/* Language selector */}
//         <div className='language-selector'>
//           <select
//             value={i18n.language?.slice(0, 2) || 'en'}
//             onChange={changeLanguage}
//             aria-label='Select language'
//           >
//             <option value='en'>EN</option>
//             <option value='de'>DE</option>
//             <option value='fr'>FR</option>
//             <option value='es'>ES</option>
//           </select>
//           {/* <ChevronDown size={14} /> */}
//         </div>

//         {/* Login and Register */}
//         <button className='login-button'>
//           {t('login')}
//         </button>

//         <button className='register-button'>
//           {t('register')}
//         </button>
//     </div>

//     {/* Mobile menu */}
//     <button
//       className='mobile-menu-button'
//       onClick={() => setMenuOpen(!menuOpen)}
//       aria-label={menuOpen ? 'Close menu' : 'Open menu'}
//       aria-expanded={menuOpen}
//     >
//       {menuOpen ? <X size={24} /> : <Menu size={24} />}
//     </button>

//   </div>
// </header>

// );
// };

// export default Navbar;

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import './Navbar.scss';
const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const changeLanguage = (event) => {
    const language = event.target.value;
    i18n.changeLanguage(language);
    localStorage.setItem('selectedLanguage', language);
    setMenuOpen(false);
  };
  return (
    <header className="navbar">
      <div className="navbar-container">
        <a href="/" className="navbar-logo">
          <ShoppingBag size={25} />
          <span>GameZone</span>
        </a>
        <div className="navbar-search">
          <Search size={19} aria-hidden="true" />
          <input
            type="text"
            placeholder={t('searchPlaceholder')}
            aria-label={t('searchPlaceholder')}
          />
        </div>
        <nav
        id="main-navigation"
          className={`navbar-links ${menuOpen ? 'active' : ''}`}
          aria-label="Main navigation"
        >
          <a href="#games" onClick={() => setMenuOpen(false)}>
            {t('games')}
          </a>
          <a href="#deals" onClick={() => setMenuOpen(false)}>
            {t('deals')}
          </a>
          <a href="#platforms" onClick={() => setMenuOpen(false)}>
            {t('platforms')}
          </a>
        </nav>
        <div className="navbar-actions">
          <div className="language-selector">
            <select
              value={i18n.language?.slice(0, 2) || 'en'}
              onChange={changeLanguage}
              aria-label="Select language"
            >
              <option value="en">EN</option>
              <option value="de">DE</option>
              <option value="fr">FR</option>
              <option value="es">ES</option>
            </select>
          </div>
          <button className="login-button" type="button">
            {t('login')}
          </button>
          <button className="register-button" type="button">
            {t('register')}
          </button>
        </div>
        <button
          className="mobile-menu-button"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
};
export default Navbar;