import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Dumbbell, Scale, User as UserIcon, LogOut } from 'lucide-react';
import { useContext } from 'react';
import { GymContext } from '../context/GymContext';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { compareList } = useContext(GymContext);
  const { isAuthenticated, user, logout } = useContext(AuthContext);
  
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path ? 'text-[var(--color-primary)] font-semibold' : 'text-[var(--color-text-main)] hover:text-[var(--color-primary)] transition-colors';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--color-border)] bg-[var(--color-darker)]/90 backdrop-blur">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-[var(--color-primary)] text-white p-2 rounded-lg group-hover:bg-[var(--color-primary-focus)] transition-colors inline-flex">
            <Dumbbell size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight text-white hidden sm:block">FitLocator</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link to="/" className={isActive('/')}>Home</Link>
          <Link to="/gyms" className={isActive('/gyms')}>Discover Gyms</Link>
          <Link to="/compare" className={`relative flex items-center gap-2 ${isActive('/compare')}`}>
            <Scale size={18} />
            <span>Compare</span>
            {compareList.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-[var(--color-primary)] text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
               {compareList.length}
              </span>
            )}
          </Link>
        </nav>
        
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
               <Link to="/profile" className="flex items-center gap-2 text-sm font-medium text-white bg-[var(--color-dark)] px-3 py-1.5 rounded-full border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-colors">
                  <UserIcon size={16} className="text-[var(--color-primary)]" />
                  <span className="truncate max-w-[100px]">{user?.name?.split(' ')[0]}</span>
               </Link>
               <button onClick={handleLogout} className="text-[var(--color-text-muted)] hover:text-red-400 transition-colors" title="Logout">
                 <LogOut size={20} />
               </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium hover:text-[var(--color-primary)] transition-colors hidden sm:block">
                 Log In
              </Link>
              <Link to="/signup" className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-focus)] text-white px-4 py-2 rounded-md font-medium transition-colors text-sm shadow-md">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
