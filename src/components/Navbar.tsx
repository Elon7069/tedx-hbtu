import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = useMemo(() => ([
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Speakers", href: location.pathname === "/" ? "#speakers" : "/#speakers" },
    { label: "Team", href: "/team" },
    { label: "Gallery", href: location.pathname === "/" ? "#gallery" : "/#gallery" },
    { label: "Partners", href: location.pathname === "/" ? "#partners" : "/#partners" },
  ]), [location.pathname]);

  const handleNavClick = (href: string, e?: React.MouseEvent) => {
    setIsOpen(false);
    
    // If it's an anchor link
    if (href.startsWith("#")) {
      e?.preventDefault();
      
      // If we're on the home page, scroll to the section
      if (location.pathname === "/") {
            const id = href.replace('#','');
            const element = document.getElementById(id);
            if (element) {
              // account for sticky nav height
              const navOffset = 80; // px
              const top = element.getBoundingClientRect().top + window.scrollY - navOffset;
              window.scrollTo({ top, behavior: 'smooth' });
            }
      } else {
        // If we're on another page, navigate to home with hash
        window.location.href = "/" + href;
      }
    } else if (href.startsWith("/#")) {
      e?.preventDefault();
      window.location.href = href;
    }
  };

  
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Observe sections to highlight active nav link
  useEffect(() => {
    const ids = ["hero", "about", "speakers", "team", "gallery", "partners"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio - a.intersectionRatio));
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-64px 0px -60% 0px", threshold: [0.25, 0.5, 0.75] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  const linkBase = "relative text-gray-300 hover:text-white transition-colors";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 border-b border-white/10 transition-all ${scrolled ? 'bg-black/70 backdrop-blur-xl shadow-lg' : 'bg-transparent backdrop-blur-sm'}`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <Link to="/" className="text-2xl font-bold font-display tracking-tight">
          <span className="text-white">TEDx</span>
          <span className="text-red-600">HBTU</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isHash = item.href.startsWith("#") || item.href.startsWith("/#");
            const targetHash = item.href.replace("/#", "");
            const isActiveRoute = (item.href === "/" && location.pathname === "/") || (item.href === location.pathname);
            const isActiveHash = isHash && (targetHash === `#${activeSection}`);
            const isActive = isActiveRoute || isActiveHash;
            const className = `${linkBase} ${isActive ? 'text-white' : ''}`;
            const LinkContent = (
              <span className="px-1">
                {item.label}
                <span className="absolute left-0 -bottom-1 h-0.5 w-full bg-transparent" />
                {isActive && (
                  <motion.span layoutId="active-link" className="absolute left-0 -bottom-1 h-0.5 w-full bg-red-600" />
                )}
              </span>
            );
            return (
              item.href.startsWith("/") && !item.href.startsWith("/#") ? (
                <Link key={item.label} to={item.href} className={`group ${className}`}>
                  {LinkContent}
                </Link>
              ) : (
                <a key={item.label} href={item.href} className={`group ${className}`} onClick={(e) => handleNavClick(item.href, e)}>
                  {LinkContent}
                </a>
              )
            );
          })}
          <Link to="/register">
            <Button className="bg-red-600 hover:bg-red-700 shadow-lg shadow-red-600/20 px-5 py-2 rounded-full">
              Register
            </Button>
          </Link>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6 text-white" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-black border-l border-white/10">
            <div className="flex flex-col gap-6 mt-8">
              {navItems.map((item) => (
                item.href.startsWith("/") && !item.href.startsWith("/#") ? (
                  <Link
                    key={item.label}
                    to={item.href}
                    className="text-gray-300 hover:text-white text-lg transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-gray-300 hover:text-white text-lg transition-colors"
                    onClick={(e) => handleNavClick(item.href, e)}
                  >
                    {item.label}
                  </a>
                )
              ))}
              <Link to="/register" onClick={() => setIsOpen(false)}>
                <Button className="bg-red-600 hover:bg-red-700 w-full">
                  Register
                </Button>
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
};

export default Navbar; 