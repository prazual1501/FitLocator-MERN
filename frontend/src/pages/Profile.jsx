import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { GymContext } from '../context/GymContext';
import { Navigate, Link } from 'react-router-dom';
import GymCard from '../components/GymCard';
import { Dumbbell, MapPin, Heart } from 'lucide-react';

const Profile = () => {
  const { user, isAuthenticated, loading } = useContext(AuthContext);
  const { wishlist } = useContext(GymContext);

  // Filter out any legacy string entries (old MongoDB format) — only render valid gym objects
  const validWishlist = wishlist.filter(g => g && typeof g === 'object' && g.id);

  if (loading) return (
     <div className="flex h-[80vh] items-center justify-center">
        <div className="w-16 h-16 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div>
     </div>
  );

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl min-h-[85vh]">
      {/* Header Profile Section */}
      <div className="bg-[var(--color-card)] rounded-3xl border border-[var(--color-border)] p-8 shadow-2xl mb-8 relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-[var(--color-primary)]/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
           <div className="w-24 h-24 bg-gradient-to-br from-[var(--color-primary)] to-purple-600 rounded-full flex items-center justify-center text-4xl font-bold text-white shadow-lg border-4 border-[var(--color-darker)]">
              {user.name.charAt(0).toUpperCase()}
           </div>
           <div className="text-center md:text-left">
              <h1 className="text-4xl font-extrabold text-white mb-2">Welcome, {user.name}!</h1>
              <p className="text-[var(--color-text-muted)] flex items-center justify-center md:justify-start gap-2">
                 <Dumbbell size={16} /> Ready to crush some goals today?
              </p>
           </div>
           <div className="md:ml-auto flex gap-4 text-center">
              <div className="bg-[var(--color-dark)] px-6 py-4 rounded-xl border border-[var(--color-border)]">
                 <div className="text-3xl font-bold text-[var(--color-primary)]">{validWishlist.length}</div>
                 <div className="text-xs text-[var(--color-text-muted)] uppercase tracking-wider font-semibold">Saved Gyms</div>
              </div>
           </div>
        </div>
      </div>

      {/* Wishlist Dashboard Grid */}
      <div className="mb-6 flex justify-between items-end">
         <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Heart className="text-[var(--color-primary)] fill-[var(--color-primary)]" size={24} /> 
            My Saved Gyms
         </h2>
      </div>

      {validWishlist.length === 0 ? (
         <div className="bg-[var(--color-card)] rounded-2xl border border-[var(--color-border)] p-12 text-center shadow-lg">
            <MapPin size={48} className="mx-auto text-[var(--color-border)] mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No gyms saved yet</h3>
            <p className="text-[var(--color-text-muted)] mb-6 max-w-md mx-auto">
               Explore the city and click the heart icon on any gym to permanently save it to your personal dashboard.
            </p>
            <Link to="/gyms" className="inline-block bg-[var(--color-primary)] text-white px-8 py-3 rounded-xl font-semibold hover:brightness-110 transition-all shadow-md">
               Discover Gyms
            </Link>
         </div>
      ) : (
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {validWishlist.map((gym, idx) => (
               <GymCard key={gym.id || idx} gym={gym} />
            ))}
         </div>
      )}
    </div>
  );
};

export default Profile;
