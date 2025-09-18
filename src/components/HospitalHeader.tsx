import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Stethoscope, Menu, X, Calendar, Phone, LogIn } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import LoginModal from "./LoginModal";

const HospitalHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'about', label: 'About', path: '/about' },
    { id: 'services', label: 'Services', path: '/services' },
    { id: 'doctors', label: 'Doctors', path: '/doctors' },
    { id: 'departments', label: 'Departments', path: '/departments' },
    { id: 'contact', label: 'Contact', path: '#contact' }, // ✅ fixed
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/' && !location.hash;
    if (path.startsWith('#')) {
      return location.hash === path;
    }
    return location.pathname === path;
  };

  const handleNavClick = (path: string) => {
    if (path.startsWith('#')) {
      const sectionId = path.replace('#', '');
      const element = document.getElementById(sectionId);

      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        window.history.replaceState(null, '', path); // update hash in URL
      } else {
        // If not on home page, navigate first and then scroll
        navigate(`/${path}`);
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          el?.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      }
    }
    setIsMenuOpen(false);
  };

  const handleLoginClick = () => {
    setIsLoginModalOpen(true);
    setIsMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-gradient-to-r from-blue-600 to-green-500 backdrop-blur-md shadow-md'
            : 'bg-gradient-to-r from-blue-600 to-green-500'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-green-500 to-blue-600 rounded-xl shadow-lg">
                <Stethoscope className="h-8 w-8 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl lg:text-2xl font-bold text-white">
                  MediCare
                </h1>
                <p className="text-sm text-gray-200">
                  Excellence in Healthcare
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) =>
                item.path.startsWith('#') ? (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.path)}
                    className={`text-sm font-medium transition-all duration-300 hover:text-yellow-200 ${
                      isActive(item.path)
                        ? 'text-yellow-200 border-b-2 border-yellow-200 pb-1'
                        : 'text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    key={item.id}
                    to={item.path}
                    className={`text-sm font-medium transition-all duration-300 hover:text-yellow-200 ${
                      isActive(item.path)
                        ? 'text-yellow-200 border-b-2 border-yellow-200 pb-1'
                        : 'text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            {/* Action Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              <ThemeToggle />
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20"
                onClick={handleLoginClick}
              >
                <LogIn className="h-4 w-4 mr-2" />
                Login
              </Button>
              <Button className="bg-blue-700 hover:bg-blue-800 text-white">
                <Calendar className="h-4 w-4 mr-2" />
                Book Appointment
              </Button>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                <Phone className="h-4 w-4 mr-2" />
                Emergency
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center space-x-2 lg:hidden">
              <ThemeToggle />
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-lg hover:bg-white/20 transition-colors"
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6 text-white" />
                ) : (
                  <Menu className="h-6 w-6 text-white" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden absolute top-full left-0 right-0 bg-gradient-to-r from-blue-600 to-green-500 backdrop-blur-md border-t shadow-lg animate-fade-in">
              <div className="container mx-auto px-4 py-6">
                <nav className="flex flex-col space-y-4">
                  {navItems.map((item) =>
                    item.path.startsWith('#') ? (
                      <button
                        key={item.id}
                        onClick={() => handleNavClick(item.path)}
                        className={`text-left py-3 px-4 rounded-lg transition-all duration-300 ${
                          isActive(item.path)
                            ? 'bg-white/20 text-yellow-200 font-medium'
                            : 'text-white hover:bg-white/10'
                        }`}
                      >
                        {item.label}
                      </button>
                    ) : (
                      <Link
                        key={item.id}
                        to={item.path}
                        onClick={() => setIsMenuOpen(false)}
                        className={`block py-3 px-4 rounded-lg transition-all duration-300 ${
                          isActive(item.path)
                            ? 'bg-white/20 text-yellow-200 font-medium'
                            : 'text-white hover:bg-white/10'
                        }`}
                      >
                        {item.label}
                      </Link>
                    )
                  )}
                  <div className="pt-4 space-y-3 border-t border-white/20">
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-white hover:bg-white/20"
                      onClick={handleLoginClick}
                    >
                      <LogIn className="h-4 w-4 mr-2" />
                      Login
                    </Button>
                    <Button className="w-full bg-blue-700 hover:bg-blue-800 text-white">
                      <Calendar className="h-4 w-4 mr-2" />
                      Book Appointment
                    </Button>
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                      <Phone className="h-4 w-4 mr-2" />
                      Emergency 24/7
                    </Button>
                  </div>
                </nav>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </>
  );
};

export default HospitalHeader;
