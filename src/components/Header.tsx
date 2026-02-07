import { Link, useLocation, useNavigate } from 'react-router';
import { Home, Menu, X, Monitor, User, LogOut, Briefcase } from 'lucide-react';
import { Button } from './ui/button';
import { useApp } from '../context/AppContext';
import { useState, useEffect, useRef } from 'react';
import logo from 'figma:asset/d0cf4ab4397e4a619d6e5c84ffadf2ca85c539ba.png';

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [hasScrollShadow, setHasScrollShadow] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const isActive = (path: string) => location.pathname === path;

  const handleMyDevicesClick = () => {
    navigate('/dashboard?tab=mydevice');
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    
    if (location.pathname === '/') {
      // If already on home page, scroll to top smoothly
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Navigate to home page
      navigate('/');
    }
  };

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    };

    if (showProfileMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showProfileMenu]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollThreshold = 500; 
      const shadowThreshold = 400; 

      if (currentScrollY > scrollThreshold) {
        if (currentScrollY > lastScrollY) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      } else {
        setIsVisible(true);
      }

      if (currentScrollY > shadowThreshold) {
        setHasScrollShadow(true);
      } else {
        setHasScrollShadow(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  return (
    <header
      className={`bg-white border-b border-gray-200 sticky top-0 z-50 transition-all duration-300 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      } ${hasScrollShadow ? 'shadow-xl backdrop-blur-sm' : 'shadow-sm'}`}
    >
      <div className="container mx-auto px-4  ">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity" onClick={handleLogoClick}>
            <img src={logo} alt="SmartFix Logo" className="h-28" />
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className={`transition-colors  ${
                isActive('/') ? 'text-[#4FC3F7]' : 'text-gray-600 hover:text-[#4FC3F7]'
              }`}
            >
              Home
            </Link>
            {(!user || user.userType === 'user') && (
              <Link
                to="/services"
                className={`transition-colors ${
                  isActive('/services') ? 'text-[#4FC3F7]' : 'text-gray-600 hover:text-[#4FC3F7]'
                }`}
              >
                Services
              </Link>
            )}
            <Link
              to="/about"
              className={`transition-colors ${
                isActive('/about') ? 'text-[#4FC3F7]' : 'text-gray-600 hover:text-[#4FC3F7]'
              }`}
            >
              About
            </Link>
            <Link
              to="/contact"
              className={`transition-colors ${
                isActive('/contact') ? 'text-[#4FC3F7]' : 'text-gray-600 hover:text-[#4FC3F7]'
              }`}
            >
              Contact
            </Link>
            {user ? (
              <>
                <Link
                  to={user.userType === 'provider' ? '/provider-dashboard' : '/dashboard'}
                  className={`transition-colors ${
                    isActive('/dashboard') || isActive('/provider-dashboard') ? 'text-[#4FC3F7]' : 'text-gray-600 hover:text-[#4FC3F7]'
                  }`}
                >
                  Dashboard
                </Link>
                {user.userType === 'user' && (
                  <button
                    onClick={handleMyDevicesClick}
                    className="flex items-center gap-2 transition-colors text-gray-600 hover:text-[#4FC3F7]"
                  >
                    <Monitor className="w-4 h-4" />
                    My Devices
                  </button>
                )}
                
                {/* User Avatar with Dropdown */}
                <div className="relative" ref={profileMenuRef}>
                  <button
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="flex items-center justify-center w-10 h-10 rounded-full bg-[#4FC3F7] text-white hover:bg-[#3DAED8] transition-all duration-300 font-semibold text-lg"
                    title={user.email}
                  >
                    {user.email.charAt(0).toUpperCase()}
                  </button>
                  
                  {showProfileMenu && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                      </div>
                      
                      <Link
                        to="/profile"
                        className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-[#4FC3F7]/10 hover:text-[#4FC3F7] transition-colors"
                        onClick={() => setShowProfileMenu(false)}
                      >
                        <User className="w-4 h-4" />
                        Profile
                      </Link>
                      
                      {user.userType === 'user' && (
                        <Link
                          to="/provider-register"
                          className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-[#4FC3F7]/10 hover:text-[#4FC3F7] transition-colors"
                          onClick={() => setShowProfileMenu(false)}
                        >
                          <Briefcase className="w-4 h-4" />
                          Register as Provider
                        </Link>
                      )}
                      
                      <div className="border-t border-gray-100 mt-2 pt-2">
                        <button
                          onClick={() => {
                            logout();
                            setShowProfileMenu(false);
                          }}
                          className="flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors w-full text-left"
                        >
                          <LogOut className="w-4 h-4" />
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Link to="/login">
                <Button size="sm" className="bg-[#4FC3F7] hover:bg-[#3DAED8] text-white">
                  Login
                </Button>
              </Link>
            )}
          </nav>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden flex flex-col gap-3 mt-4 pt-4 border-t pb-4">
            <Link
              to="/"
              className="text-gray-600 hover:text-[#4FC3F7]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            {(!user || user.userType === 'user') && (
              <Link
                to="/services"
                className="text-gray-600 hover:text-[#4FC3F7]"
                onClick={() => setMobileMenuOpen(false)}
              >
                Services
              </Link>
            )}
            <Link
              to="/about"
              className="text-gray-600 hover:text-[#4FC3F7]"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-gray-600 hover:text-[#4FC3F7]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            {user ? (
              <>
                {/* Mobile User Info */}
                <div className="flex items-center gap-3 px-3 py-2 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#4FC3F7] text-white font-semibold text-lg">
                    {user.email.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500 truncate">{user.email}</p>
                  </div>
                </div>
                
                <Link
                  to={user.userType === 'provider' ? '/provider-dashboard' : '/dashboard'}
                  className="text-gray-600 hover:text-[#4FC3F7]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
                {user.userType === 'user' && (
                  <>
                    <button
                      onClick={() => {
                        handleMyDevicesClick();
                        setMobileMenuOpen(false);
                      }}
                      className="flex items-center gap-2 text-gray-600 hover:text-[#4FC3F7] text-left"
                    >
                      <Monitor className="w-4 h-4" />
                      My Devices
                    </button>
                    <Link
                      to="/provider-register"
                      className="flex items-center gap-2 text-gray-600 hover:text-[#4FC3F7]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Briefcase className="w-4 h-4" />
                      Register as Provider
                    </Link>
                  </>
                )}
                <Button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  variant="outline"
                  size="sm"
                  className="border-red-500 text-red-600 hover:bg-red-50"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                <Button size="sm" className="bg-[#4FC3F7] hover:bg-[#3DAED8] text-white w-full">
                  Login
                </Button>
              </Link>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}