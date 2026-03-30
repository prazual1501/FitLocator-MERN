import { useParams, Link } from 'react-router-dom';
import { useContext } from 'react';
import { 
  MapPin, Star, Clock, AlertCircle, Scale, 
  Heart, ArrowLeft, CheckCircle 
} from 'lucide-react';
import { GymContext } from '../context/GymContext';

const GymDetail = () => {
  const { id } = useParams();
  const { allGyms, compareList, toggleCompare, wishlist, toggleWishlist } = useContext(GymContext);
  
  const gym = allGyms.find(g => g.id === id);

  if (!gym) {
    return (
      <div className="container mx-auto px-4 py-32 text-center h-[70vh] flex flex-col justify-center items-center">
        <h2 className="text-3xl font-bold text-white mb-4">Gym not found</h2>
        <p className="text-[var(--color-text-muted)] mb-8">The fitness center you are looking for does not exist or has been removed.</p>
        <Link to="/gyms" className="bg-[var(--color-primary)] text-white px-6 py-3 rounded-lg font-medium hover:bg-[var(--color-primary-focus)] transition-colors inline-block">
          Browse All Gyms
        </Link>
      </div>
    );
  }

  const inCompare = compareList.find(item => item.id === gym.id);
  const isHearted = wishlist.some(g => g.id === gym.id);

  return (
    <div className="bg-[var(--color-darker)] min-h-screen">
      {/* Immersive Header */}
      <div className="relative h-[50vh] min-h-[400px] w-full">
        <img 
          src={gym.image} 
          alt={gym.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-darker)] via-black/50 to-transparent" />
        
        {/* Navigation & Actions Top */}
        <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10 w-full max-w-7xl mx-auto">
          <Link to="/gyms" className="flex items-center gap-2 text-white bg-black/40 backdrop-blur-md px-4 py-2 rounded-full hover:bg-black/60 transition-colors text-sm font-medium border border-white/10">
            <ArrowLeft size={16} /> Back to Listings
          </Link>
          <button 
            onClick={() => toggleWishlist(gym)}
             className="w-10 h-10 flex items-center justify-center bg-black/40 backdrop-blur-md rounded-full text-white hover:text-red-500 transition-colors border border-white/10"
          >
            <Heart size={20} fill={isHearted ? "currentColor" : "none"} className={isHearted ? "text-red-500" : ""} />
          </button>
        </div>

        {/* Title Content Bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-8 container mx-auto z-10 font-sans">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 max-w-5xl mx-auto">
             <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-1 bg-yellow-500/20 text-yellow-500 backdrop-blur-md px-3 py-1 rounded-full text-sm font-bold border border-yellow-500/30">
                     <Star size={14} fill="currentColor" /> {gym.rating}
                  </div>
                  <span className="text-white/80 text-sm">Excellent Reviews</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 leading-tight">
                  {gym.name}
                </h1>
                <div className="flex items-center text-white/80 font-medium text-lg">
                  <MapPin size={20} className="mr-2 text-[var(--color-primary)]" />
                  {gym.location}
                </div>
             </div>
             
             <div className="bg-[var(--color-card)]/80 backdrop-blur-xl border border-[var(--color-border)] rounded-2xl p-6 shadow-2xl shrink-0 min-w-[280px]">
                <div className="text-[var(--color-text-muted)] text-sm font-medium mb-1">Starting From</div>
                <div className="flex items-end gap-1 mb-6">
                   <div className="text-4xl font-bold text-white">${gym.price}</div>
                   <div className="text-[var(--color-text-muted)] mb-1">/month</div>
                </div>
                <button 
                  onClick={() => toggleCompare(gym)}
                  className={`w-full flex justify-center py-3.5 rounded-xl font-bold transition-all text-sm items-center gap-2 ${
                    inCompare 
                      ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)] border border-[var(--color-primary)]' 
                      : 'bg-white text-black hover:bg-gray-200'
                  }`}
                >
                  <Scale size={18} /> {inCompare ? 'Added to Compare List' : 'Add to Compare'}
                </button>
             </div>
          </div>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="container mx-auto px-4 py-16">
         <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
            
            {/* Left Column - Details */}
            <div className="md:col-span-2 space-y-12">
               
               <section>
                 <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                   About the Gym
                 </h2>
                 <p className="text-[var(--color-text-muted)] leading-relaxed text-lg">
                   {gym.description}
                 </p>
               </section>

               <section>
                 <h2 className="text-2xl font-bold text-white mb-6">World-Class Facilities</h2>
                 <div className="grid grid-cols-2 gap-4">
                    {gym.facilities.map((fac, idx) => (
                       <div key={idx} className="flex items-center gap-3 text-[var(--color-text-muted)] font-medium bg-[var(--color-card)] border border-[var(--color-border)] p-4 rounded-xl">
                          <CheckCircle className="text-[var(--color-primary)]" size={20} />
                          {fac}
                       </div>
                    ))}
                 </div>
               </section>

               <section className="bg-red-500/5 border border-red-500/20 rounded-2xl p-8">
                 <h2 className="text-xl font-bold text-red-400 mb-4 flex items-center gap-2">
                    <AlertCircle size={24} /> Rules & Guidelines
                 </h2>
                 <p className="text-red-400/80 leading-relaxed font-medium">
                   {gym.rules}
                 </p>
               </section>

            </div>

            {/* Right Column - Info Card */}
            <div className="space-y-6">
               <div className="bg-[var(--color-card)] rounded-2xl border border-[var(--color-border)] p-8 sticky top-24 shadow-xl">
                  <h3 className="text-xl font-bold text-white mb-6">Operating Hours</h3>
                  
                  <div className="space-y-4">
                     <div className="flex items-start gap-4 pb-4 border-b border-[var(--color-border)]">
                        <Clock className="text-[var(--color-primary)] mt-1 shrink-0" size={24} />
                        <div>
                           <div className="font-semibold text-white mb-1">Standard Timings</div>
                           <div className="text-[var(--color-text-muted)] text-sm">{gym.timings}</div>
                        </div>
                     </div>
                     
                     <div className="bg-[var(--color-dark)] p-4 rounded-xl text-sm font-medium text-center text-[var(--color-text-muted)]">
                        <span className="text-green-400 font-bold block mb-1">Currently Open</span>
                        Closes based on daily schedule
                     </div>
                  </div>
               </div>
            </div>

         </div>
      </div>
    </div>
  );
};

export default GymDetail;
