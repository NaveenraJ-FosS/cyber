import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'wouter';
import { Search, ShoppingCart, User, Menu, X, UserCircle, Lock, CreditCard, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import logoImage from '@assets/WhatsApp Image 2025-10-15 at 14.19.39_74cb688d_1760521612888.jpg';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useCart } from '../context/CartContext';
import { useQuery } from '@tanstack/react-query';
import type { Course } from '@shared/schema';

export default function Header() {
  const [location, navigate] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileSearchQuery, setMobileSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMobileDropdown, setShowMobileDropdown] = useState(false);
  const { cartCount, currentUser, logout } = useCart();
  const searchRef = useRef<HTMLDivElement>(null);
  const mobileSearchRef = useRef<HTMLDivElement>(null);

  // Fetch all courses for search
  const { data: courses = [] } = useQuery<Course[]>({
    queryKey: ['/api/courses'],
  });

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Filter courses based on search query
  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.provider.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredMobileCourses = courses.filter(course =>
    course.title.toLowerCase().includes(mobileSearchQuery.toLowerCase()) ||
    course.provider.toLowerCase().includes(mobileSearchQuery.toLowerCase())
  );

  // Handle search input change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    setShowDropdown(value.length > 0);
  };

  const handleMobileSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setMobileSearchQuery(value);
    setShowMobileDropdown(value.length > 0);
  };

  // Handle course selection
  const handleCourseSelect = (courseId: string) => {
    navigate(`/course/${courseId}`);
    setSearchQuery('');
    setShowDropdown(false);
  };

  const handleMobileCourseSelect = (courseId: string) => {
    navigate(`/course/${courseId}`);
    setMobileSearchQuery('');
    setShowMobileDropdown(false);
    setMobileMenuOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
      if (mobileSearchRef.current && !mobileSearchRef.current.contains(event.target as Node)) {
        setShowMobileDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Online Courses', href: '/online-courses' },
    { name: 'Offline Courses', href: '/offline-courses' },
    { name: 'Virtual Lab', href: '/virtual-lab' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact Us', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-card shadow-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3" data-testid="logo-link">
              <img 
                src={logoImage} 
                alt="CyberNetworking Logo" 
                className={`${location === '/' ? 'h-14 rounded-full' : 'h-10'} w-auto object-contain`}
              />
              {location === '/' && (
                <span className="font-bold text-black text-xl hidden sm:inline">
                  CyberNetworking
                </span>
              )}
            </Link>
          </div>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full" ref={searchRef}>
              <Input
                type="text"
                placeholder="What do you want to learn?"
                className="w-full pl-10"
                value={searchQuery}
                onChange={handleSearchChange}
                data-testid="search-input"
              />
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              
              {/* Search Dropdown */}
              {showDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-lg max-h-96 overflow-y-auto z-50" data-testid="search-dropdown">
                  {filteredCourses.length > 0 ? (
                    <div className="py-2">
                      {filteredCourses.map((course) => (
                        <div
                          key={course.id}
                          onClick={() => handleCourseSelect(course.id)}
                          className="px-4 py-3 hover:bg-accent cursor-pointer transition-colors flex items-center gap-3 border-b border-border last:border-b-0"
                          data-testid={`search-result-${course.id}`}
                        >
                          <img
                            src={course.thumbnail}
                            alt={course.title}
                            className="w-16 h-12 object-cover rounded"
                          />
                          <div className="flex-1">
                            <h4 className="font-semibold text-sm text-foreground">{course.title}</h4>
                            <p className="text-xs text-muted-foreground">{course.provider}</p>
                          </div>
                          <div className="text-sm font-bold text-primary">₹{course.price}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="px-4 py-8 text-center text-muted-foreground" data-testid="no-results">
                      No courses found
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  location === item.href ? 'text-blue-600' : 'text-blue-600 hover:text-yellow-500'
                }`}
                data-testid={`nav-${item.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            {currentUser ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2" data-testid="user-menu-button">
                    <User className="h-4 w-4" />
                    <span className="hidden sm:inline">{currentUser.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <Link href="/profile">
                    <DropdownMenuItem className="cursor-pointer" data-testid="menu-profile">
                      <UserCircle className="h-4 w-4 mr-2" />
                      Profile
                    </DropdownMenuItem>
                  </Link>
                  <Link href="/change-password">
                    <DropdownMenuItem className="cursor-pointer" data-testid="menu-change-password">
                      <Lock className="h-4 w-4 mr-2" />
                      Change Password
                    </DropdownMenuItem>
                  </Link>
                  <Link href="/transaction">
                    <DropdownMenuItem className="cursor-pointer" data-testid="menu-transaction">
                      <CreditCard className="h-4 w-4 mr-2" />
                      Transaction
                    </DropdownMenuItem>
                  </Link>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    className="cursor-pointer text-red-600" 
                    onClick={handleLogout}
                    data-testid="menu-logout"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href="/login" className="hidden sm:inline-flex" data-testid="login-button">
                <Button variant="ghost" className="flex items-center space-x-2">
                  <User className="h-4 w-4" />
                  <span>Login</span>
                </Button>
              </Link>
            )}
            
            <Link href="/my-courses" className="relative" data-testid="cart-button">
              <Button variant="ghost" size="sm" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>
            </Link>

            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="mobile-menu-button"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border" data-testid="mobile-menu">
          <div className="px-4 py-4 space-y-3">
            <div className="mb-4 relative" ref={mobileSearchRef}>
              <Input
                type="text"
                placeholder="What do you want to learn?"
                className="w-full"
                value={mobileSearchQuery}
                onChange={handleMobileSearchChange}
                data-testid="mobile-search-input"
              />
              
              {/* Mobile Search Dropdown */}
              {showMobileDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-lg max-h-96 overflow-y-auto z-50" data-testid="mobile-search-dropdown">
                  {filteredMobileCourses.length > 0 ? (
                    <div className="py-2">
                      {filteredMobileCourses.map((course) => (
                        <div
                          key={course.id}
                          onClick={() => handleMobileCourseSelect(course.id)}
                          className="px-4 py-3 hover:bg-accent cursor-pointer transition-colors flex items-center gap-3 border-b border-border last:border-b-0"
                          data-testid={`mobile-search-result-${course.id}`}
                        >
                          <img
                            src={course.thumbnail}
                            alt={course.title}
                            className="w-16 h-12 object-cover rounded"
                          />
                          <div className="flex-1">
                            <h4 className="font-semibold text-sm text-foreground">{course.title}</h4>
                            <p className="text-xs text-muted-foreground">{course.provider}</p>
                          </div>
                          <div className="text-sm font-bold text-primary">₹{course.price}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="px-4 py-8 text-center text-muted-foreground" data-testid="mobile-no-results">
                      No courses found
                    </div>
                  )}
                </div>
              )}
            </div>
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block text-blue-600 hover:text-yellow-500 transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
                data-testid={`mobile-nav-${item.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              >
                {item.name}
              </Link>
            ))}
            {!currentUser && (
              <Link
                href="/login"
                className="block text-primary hover:text-primary/80 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="mobile-login-button"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
