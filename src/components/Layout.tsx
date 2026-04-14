import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Car, Menu, X, Phone, Mail, MapPin, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { auth, googleProvider } from '@/src/firebase';
import { signInWithPopup, signOut } from 'firebase/auth';
import { useAuthState } from 'react-firebase-hooks/auth';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const [user] = useAuthState(auth);
  const location = useLocation();
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inventory', href: '/used-cars' },
    { name: 'Service', href: '/service' },
    { name: 'Logistics', href: '/transport' },
    { name: 'Finance', href: '/financing' },
    { name: 'Contact', href: '/contact' },
  ];

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Login failed', error);
    }
  };

  const handleLogout = () => signOut(auth);

  return (
    <nav className={cn(
      "fixed top-0 z-50 w-full transition-all duration-700 ease-in-out",
      scrolled 
        ? "glass-dark h-16 border-b border-white/10 shadow-2xl" 
        : "bg-transparent h-24"
    )}>
      <div className="container mx-auto px-6 flex h-full items-center justify-between">
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-slate-950 transition-transform duration-500 group-hover:rotate-12">
            <Car className="h-5 w-5" />
          </div>
          <span className="text-lg font-black tracking-tighter transition-colors duration-500 uppercase text-white">MC MOTORS</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10 text-[10px] uppercase tracking-[0.2em] font-black">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "transition-all duration-300 hover:text-white relative py-2",
                location.pathname === link.href 
                  ? "text-white" 
                  : "text-white/40"
              )}
            >
              {link.name}
            </Link>
          ))}
          <div className="h-3 w-px mx-2 bg-white/10 transition-colors duration-500" />
          {user ? (
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 shadow-sm overflow-hidden ring-1 ring-white/10">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || ''} className="w-full h-full object-cover" />
                ) : (
                  <User className="w-full h-full p-2 text-slate-400" />
                )}
              </div>
              <button onClick={handleLogout} className="text-[9px] transition-colors uppercase tracking-widest font-black text-white/40 hover:text-white">Logout</button>
            </div>
          ) : (
            <Button variant="default" size="sm" onClick={handleLogin} className="rounded-full px-6 h-9 font-black shadow-sm transition-all duration-300 uppercase tracking-widest text-[9px] bg-white text-slate-900 hover:bg-slate-200">
              Login
            </Button>
          )}
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden flex items-center">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild nativeButton>
              <Button variant="ghost" size="icon" className={cn(
                "rounded-xl transition-all duration-500",
                scrolled ? "text-slate-900" : "text-white"
              )}>
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full border-none shadow-2xl p-0 overflow-hidden">
              <div className="h-full flex flex-col bg-slate-950 text-white p-12">
                <div className="flex flex-col space-y-10 mt-12">
                  <div className="flex items-center space-x-4 mb-12">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-slate-950">
                      <Car className="h-7 w-7" />
                    </div>
                    <span className="text-2xl font-black tracking-tighter uppercase">MC MOTORS</span>
                  </div>
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "text-4xl font-black transition-all duration-300 uppercase tracking-tighter",
                        location.pathname === link.href ? "text-white" : "text-slate-700 hover:text-white"
                      )}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
                <div className="mt-auto pt-10 border-t border-white/5">
                  {user ? (
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 rounded-xl bg-white/5 overflow-hidden border border-white/10">
                        {user.photoURL && <img src={user.photoURL} alt="" className="w-full h-full object-cover" />}
                      </div>
                      <div className="flex flex-col">
                        <p className="font-black text-lg text-white uppercase tracking-tight">{user.displayName}</p>
                        <button onClick={handleLogout} className="text-xs text-slate-500 font-bold text-left hover:text-red-500 uppercase tracking-widest">Logout</button>
                      </div>
                    </div>
                  ) : (
                    <Button onClick={handleLogin} className="w-full h-16 rounded-2xl text-xs font-black uppercase tracking-widest bg-white text-slate-950 hover:bg-slate-200">Login</Button>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white pt-32 pb-16 overflow-hidden relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-32">
          <div className="space-y-10">
            <Link to="/" className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-slate-950">
                <Car className="h-7 w-7" />
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase">MC MOTORS</span>
            </Link>
            <p className="text-slate-500 text-lg leading-relaxed font-medium max-w-xs">
              Redefining automotive excellence through precision and world-class service.
            </p>
          </div>

          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-700 mb-10">Navigation</h3>
            <ul className="space-y-4 text-slate-400 font-bold uppercase text-xs tracking-widest">
              <li><Link to="/used-cars" className="hover:text-white transition-all">Inventory</Link></li>
              <li><Link to="/service" className="hover:text-white transition-all">Service</Link></li>
              <li><Link to="/transport" className="hover:text-white transition-all">Logistics</Link></li>
              <li><Link to="/financing" className="hover:text-white transition-all">Finance</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-700 mb-10">Connect</h3>
            <div className="space-y-8">
              <div className="group">
                <p className="text-[9px] font-black text-slate-700 uppercase tracking-widest mb-1">Inquiries</p>
                <p className="text-lg font-black text-slate-300">info@mcmotors.com</p>
              </div>
              <div className="group">
                <p className="text-[9px] font-black text-slate-700 uppercase tracking-widest mb-1">Direct</p>
                <p className="text-lg font-black text-slate-300">01234 567 890</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-700 mb-10">Location</h3>
            <div className="space-y-6">
              <p className="text-slate-400 font-bold text-sm leading-relaxed uppercase tracking-widest">
                123 Dealership Road,<br />London, United Kingdom
              </p>
              <div className="pt-6 border-t border-white/5">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-black text-slate-700 uppercase tracking-widest">Status</span>
                  <span className="text-[10px] font-black text-green-500 uppercase tracking-widest">Open Now</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] text-slate-700 font-black uppercase tracking-[0.2em]">
          <p>&copy; {new Date().getFullYear()} MC MOTORS. All Rights Reserved.</p>
          <div className="flex gap-10">
            <Link to="#" className="hover:text-white transition-colors">Privacy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};
