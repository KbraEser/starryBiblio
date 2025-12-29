import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  BsBook,
  BsBookmark,
  BsCheckCircle,
  BsCollection,
  BsSearch,
  BsPerson,
  BsBoxArrowRight,
  BsGear,
  BsChevronDown,
} from "react-icons/bs";
import { useAuth } from "../../hooks/useAuth";
import backgroundImage from "../../Gemini_Generated_Image_piskeipiskeipisk.png";
import "./MainLayout.css";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { to: "/", icon: BsBook, label: "Tüm kitaplar" },
    { to: "/about", icon: BsBookmark, label: "Okuma listem" },
    { to: "/profile", icon: BsCheckCircle, label: "Okunmuş kitaplarım" },
    { to: "/profile", icon: BsCollection, label: "Koleksiyonum" },
    { to: "/search", icon: BsSearch, label: "Kitap ara" },
  ];

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target as Node)
      ) {
        setIsUserMenuOpen(false);
      }
    };

    if (isUserMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isUserMenuOpen]);

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    navigate("/");
  };

  return (
    <div className="main-layout">
      {/* Arka plan resmi */}
      <div
        className="background-overlay"
        style={{
          backgroundImage: `url(${backgroundImage})`,
        }}
      />

      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-content">
            {/* Logo/Brand */}
            <Link to="/" className="navbar-brand">
              <BsBook className="navbar-brand-icon" />
              <span className="navbar-brand-text">StarryBiblio</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="navbar-nav">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = isActive(link.to);
                return (
                  <Link
                    key={link.to + link.label}
                    to={link.to}
                    className={`nav-link ${active ? "active" : ""}`}
                  >
                    <Icon className="nav-link-icon" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Auth Section */}
            <div className="navbar-auth">
              {isAuthenticated ? (
                /* Kullanıcı Menüsü */
                <div className="user-menu" ref={userMenuRef}>
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="user-menu-button"
                  >
                    <div className="user-avatar-container">
                      {user?.picture ? (
                        <img
                          src={user.picture}
                          alt={user.name || "Kullanıcı"}
                          className="user-avatar"
                        />
                      ) : (
                        <div className="user-avatar-placeholder">
                          <BsPerson />
                        </div>
                      )}
                      <span className="user-name">
                        {user?.name || "Kullanıcı"}
                      </span>
                      <BsChevronDown
                        className={`user-menu-chevron ${
                          isUserMenuOpen ? "open" : ""
                        }`}
                      />
                    </div>
                  </button>

                  {/* Dropdown Menü */}
                  {isUserMenuOpen && (
                    <div className="user-dropdown">
                      <div className="user-dropdown-header">
                        <p className="user-dropdown-name">
                          {user?.name || "Kullanıcı"}
                        </p>
                        <p className="user-dropdown-email">{user?.email}</p>
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="user-dropdown-item"
                      >
                        <BsPerson className="user-dropdown-item-icon" />
                        <span>Profilim</span>
                      </Link>
                      <Link
                        to="/settings"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="user-dropdown-item"
                      >
                        <BsGear className="user-dropdown-item-icon" />
                        <span>Ayarlar</span>
                      </Link>
                      <div className="user-dropdown-divider"></div>
                      <button
                        onClick={handleLogout}
                        className="user-dropdown-item logout"
                      >
                        <BsBoxArrowRight className="user-dropdown-item-icon" />
                        <span>Çıkış Yap</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                /* Giriş Butonu */
                <Link to="/auth/login" className="login-button">
                  <BsPerson />
                  <span className="login-button-text">Giriş Yap</span>
                </Link>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="mobile-menu-button"
                aria-label="Menu"
              >
                {isMobileMenuOpen ? (
                  <svg
                    className="mobile-menu-icon"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                ) : (
                  <svg
                    className="mobile-menu-icon"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M4 6h16M4 12h16M4 18h16"></path>
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="mobile-nav">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = isActive(link.to);
                return (
                  <Link
                    key={link.to + link.label}
                    to={link.to}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`mobile-nav-link ${active ? "active" : ""}`}
                  >
                    <Icon className="mobile-nav-link-icon" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
              {!isAuthenticated && (
                <Link
                  to="/auth/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mobile-login-button"
                >
                  <BsPerson className="mobile-nav-link-icon" />
                  <span>Giriş Yap</span>
                </Link>
              )}
              {isAuthenticated && (
                <>
                  <div className="mobile-nav-divider"></div>
                  <Link
                    to="/profile"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="mobile-nav-link"
                  >
                    <BsPerson className="mobile-nav-link-icon" />
                    <span>Profilim</span>
                  </Link>
                  <Link
                    to="/settings"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="mobile-nav-link"
                  >
                    <BsGear className="mobile-nav-link-icon" />
                    <span>Ayarlar</span>
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="mobile-nav-link logout"
                    style={{ width: "100%" }}
                  >
                    <BsBoxArrowRight className="mobile-nav-link-icon" />
                    <span>Çıkış Yap</span>
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">{children}</main>
    </div>
  );
};

export default MainLayout;
