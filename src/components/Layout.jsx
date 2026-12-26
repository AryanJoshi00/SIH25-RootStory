import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, QrCode, Home, Info, Smartphone } from "lucide-react";
import logo from "../assets/logo.png";
import RootScrollbar from "./RootScrollbar";

const REPO_URL = "https://github.com/AryanJoshi00/SIH25-RootStory";

const getTitle = (pathname) => {
  const [page, code] = pathname.split("/").filter(Boolean);
  const titles = {
    scan: "Scan QR Code",
    about: "About",
    download: "Mobile App",
    product: code && `Product ${code.toUpperCase()}`,
    recall: code && `Recall Check ${code.toUpperCase()}`,
  };
  if (!page) return "RootStory | Trace Ayurvedic herbs from farm to shelf";
  return `${titles[page] || "Page Not Found"} | RootStory`;
};

const Layout = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: "Home", href: "/", icon: Home },
    { name: "Scan", href: "/scan", icon: QrCode },
    { name: "App", href: "/download", icon: Smartphone },
    { name: "About", href: "/about", icon: Info },
  ];

  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = getTitle(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const closeOnEscape = (e) => e.key === "Escape" && setIsMobileMenuOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMobileMenuOpen]);

  return (
    <div className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] focus:bg-white focus:text-herb-800 focus:px-4 focus:py-3 focus:rounded-lg focus:shadow-lg"
      >
        Skip to content
      </a>
      <RootScrollbar />
      
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-herb-200/30 fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            {/* Logo */}
            <div className="flex-1">
              <Link to="/" className="flex items-center space-x-3">
                <img 
                  src={logo} 
                  alt="RootStory Logo" 
                  className="w-12 h-12 border-2 border-black rounded-xl"
                />
                <div>
                  <span className="text-2xl font-display font-bold text-herb-800">
                    RootStory
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation - Centered */}
            <nav aria-label="Main" className="hidden md:flex lg:space-x-8">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`flex items-center space-x-2 px-3 lg:px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                      isActive(item.href)
                        ? "bg-gradient-to-r from-herb-100 to-mint-100 text-herb-800 shadow-md"
                        : "text-herb-800 hover:text-herb-900 hover:bg-gradient-to-r hover:from-herb-50 hover:to-mint-50 hover:shadow-sm"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Mobile menu button */}
            <div className="flex-1 flex justify-end">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-3 rounded-lg hover:bg-earth-100 transition-colors"
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Main"
            className="md:hidden border-t border-herb-200 bg-white shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <div className="px-6 py-4 space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center space-x-4 px-4 py-4 rounded-xl text-base font-medium transition-all duration-200 ${
                      isActive(item.href)
                        ? "bg-gradient-to-r from-herb-100 to-mint-100 text-herb-800 shadow-md"
                        : "text-herb-800 hover:text-herb-900 hover:bg-gradient-to-r hover:from-herb-50 hover:to-mint-50 hover:shadow-sm"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main id="main" tabIndex={-1} className="flex-1 pt-16 focus:outline-none">{children}</main>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 border-t border-slate-600/20 mt-0 backdrop-blur-sm relative overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-3">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.1) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <img 
                  src={logo} 
                  alt="RootStory Logo" 
                  className="w-10 h-10 border-2 border-white rounded-xl"
                />
                <span className="text-2xl font-display font-bold text-white">
                  ROOTSTORY
                </span>
              </div>
              <p className="text-slate-300 text-base leading-relaxed mb-6 max-w-md">
                No ayurphobia, only RootStory. A prototype for tracing Ayurvedic
                herbs from farm to shelf.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-6">
                Quick Links
              </h3>
              <div className="space-y-1">
                <Link
                  to="/scan"
                  className="block py-2.5 text-slate-300 hover:text-white transition-colors text-sm"
                >
                  Scan QR Code
                </Link>
                <Link
                  to="/about"
                  className="block py-2.5 text-slate-300 hover:text-white transition-colors text-sm"
                >
                  About Us
                </Link>
                <Link
                  to="/download"
                  className="block py-2.5 text-slate-300 hover:text-white transition-colors text-sm"
                >
                  Mobile App
                </Link>
                <Link
                  to="/recall/D999XX"
                  className="block py-2.5 text-slate-300 hover:text-white transition-colors text-sm"
                >
                  Recall Check
                </Link>
                <Link
                  to="/"
                  className="block py-2.5 text-slate-300 hover:text-white transition-colors text-sm"
                >
                  Home
                </Link>
              </div>
            </div>

            {/* Project */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-6">Project</h3>
              <div className="space-y-1">
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="block py-2.5 text-slate-300 hover:text-white transition-colors text-sm"
                >
                  Source code on GitHub
                </a>
                <a
                  href={`${REPO_URL}/issues`}
                  target="_blank"
                  rel="noreferrer"
                  className="block py-2.5 text-slate-300 hover:text-white transition-colors text-sm"
                >
                  Report a problem
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-700/50 mt-12 pt-8">
            <div className="text-center">
              <p className="text-sm text-slate-400">
                © 2025 ROOTSTORY. Built with ❤️ for Smart India Hackathon 2025.
                All products and results shown are sample data.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
