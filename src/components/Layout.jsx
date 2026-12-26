import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";
import RootScrollbar from "./RootScrollbar";

const REPO_URL = "https://github.com/AryanJoshi00/SIH25-RootStory";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Scan", href: "/scan" },
  { name: "App", href: "/download" },
  { name: "About", href: "/about" },
];

const getTitle = (pathname) => {
  const [page, code] = pathname.split("/").filter(Boolean);
  const titles = {
    scan: "Scan a code",
    about: "About",
    download: "Mobile app",
    product: code && `Batch ${code.toUpperCase()}`,
    recall: code && `Recall check ${code.toUpperCase()}`,
  };
  if (!page) return "RootStory: trace Ayurvedic herbs from farm to shelf";
  return `${titles[page] || "Page not found"} - RootStory`;
};

const Layout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = getTitle(pathname);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const closeOnEscape = (e) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  const linkProps = ({ href }) => ({
    to: href,
    onClick: () => setIsMenuOpen(false),
    "aria-current": pathname === href ? "page" : undefined,
  });

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] focus:bg-white focus:px-4 focus:py-3"
      >
        Skip to content
      </a>
      <RootScrollbar />

      <header className="bg-white border-b border-soil-200 fixed top-0 left-0 right-0 z-50 md:pr-[36px]">
        <div className="page flex items-center justify-between h-16">
          <Link {...linkProps({ href: "/" })} className="flex items-center gap-3">
            <img src={logo} alt="" width="44" height="44" className="rounded" />
            <span className="font-display text-2xl text-leaf-900">RootStory</span>
          </Link>

          <nav aria-label="Main" className="hidden md:flex gap-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                {...linkProps(item)}
                className="px-4 py-2 text-lg underline-offset-8 decoration-2 hover:underline aria-[current=page]:underline"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-3 -mr-3"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Main"
            className="md:hidden border-t border-soil-200 max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            {navigation.map((item) => (
              <Link
                key={item.name}
                {...linkProps(item)}
                className="page block py-3.5 text-xl border-b border-soil-200 last:border-0 aria-[current=page]:font-bold"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <main id="main" tabIndex={-1} className="pt-16 focus:outline-none">
        {children}
      </main>

      <footer className="bg-soil-800 text-white">
        <div className="page py-12 flex flex-wrap justify-between gap-x-16 gap-y-8">
          <div className="max-w-sm">
            <p className="font-display text-3xl">RootStory</p>
            <p className="mt-2 text-lg">
              No ayurphobia. A prototype from Smart India Hackathon 2025, with
              sample data throughout.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-x-12 text-lg">
            {navigation.slice(1).map((item) => (
              <li key={item.name}>
                <Link to={item.href} className="block py-2 hover:underline underline-offset-4">
                  {item.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/recall/D999XX" className="block py-2 hover:underline underline-offset-4">
                Sample recall
              </Link>
            </li>
            <li>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="block py-2 hover:underline underline-offset-4"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
};

export default Layout;
