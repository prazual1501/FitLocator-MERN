import { MapPin, Star, Scale, Heart, Info } from 'lucide-react';
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { GymContext } from '../context/GymContext';

const GymCard = ({ gym }) => {
  const { compareList, toggleCompare, wishlist, toggleWishlist } = useContext(GymContext);

  // Safety guard: if gym is not a proper object, render nothing
  if (!gym || typeof gym !== 'object' || !gym.id) return null;

  const inCompare = compareList.find(item => item.id === gym.id);
  const isHearted = wishlist.some(g => g?.id === gym.id);
  const facilities = Array.isArray(gym.facilities) ? gym.facilities : [];

  return (
    <div className="bg-[var(--color-card)] rounded-xl overflow-hidden border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-all group flex flex-col h-full hover:shadow-lg hover:-translate-y-1">
      {/* Image container */}
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <img
          src={gym.image}
          alt={gym.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2 py-1 flex items-center gap-1 rounded text-sm text-yellow-400 font-semibold border border-white/10">
          <Star size={14} fill="currentColor" /> {gym.rating}
        </div>
        <button
          onClick={(e) => { e.preventDefault(); toggleWishlist(gym); }}
          className="absolute top-3 right-3 p-2 bg-black/50 backdrop-blur-md rounded-full text-white hover:text-red-500 transition-colors border border-white/10 z-10"
        >
          <Heart size={18} fill={isHearted ? "currentColor" : "none"} className={isHearted ? "text-red-500" : ""} />
        </button>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-white line-clamp-1">{gym.name}</h3>
          <div className="text-[var(--color-primary)] font-bold text-lg shrink-0 pl-2">
            ${gym.price}<span className="text-sm text-[var(--color-text-muted)] font-normal">/mo</span>
          </div>
        </div>

        <div className="flex items-center text-[var(--color-text-muted)] text-sm mb-4">
          <MapPin size={16} className="mr-1 shrink-0" />
          <span className="truncate">{gym.location}</span>
        </div>

        {/* Facilities Preview */}
        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
          {facilities.slice(0, 3).map((facility, idx) => (
            <span key={idx} className="bg-[var(--color-darker)] border border-[var(--color-border)] text-xs px-2 py-1 rounded text-[var(--color-text-muted)]">
              {facility}
            </span>
          ))}
          {facilities.length > 3 && (
            <span className="bg-[var(--color-darker)] border border-[var(--color-border)] text-xs px-2 py-1 rounded text-[var(--color-text-muted)]">
              +{facilities.length - 3}
            </span>
          )}
        </div>

        {/* Actions - Now guaranteed at the bottom because of mt-auto if needed */}
        <div className="flex items-center gap-2 mt-auto pt-4 border-t border-[var(--color-border)]">
          <button
            onClick={(e) => { e.preventDefault(); toggleCompare(gym); }}
            className={`flex-1 flex justify-center py-2.5 rounded-lg border font-medium transition-colors text-sm items-center gap-2 ${inCompare
                ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)] border-[var(--color-primary)]/50 hover:bg-[var(--color-primary)]/20'
                : 'border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-white hover:border-[var(--color-primary)]'
              }`}
          >
            <Scale size={16} /> {inCompare ? 'Added' : 'Compare'}
          </button>

          <Link
            to={`/gyms/${gym.id}`}
            className="flex-1 flex justify-center py-2.5 rounded-lg bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-focus)] font-medium transition-colors text-sm items-center gap-1"
          >
            <Info size={16} /> Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default GymCard;
