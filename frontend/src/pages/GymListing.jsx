import { useContext, useState } from 'react';
import { SlidersHorizontal, MapPin, Search as SearchIcon, AlertCircle, LayoutGrid, Map } from 'lucide-react';
import { GymContext } from '../context/GymContext';
import GymCard from '../components/GymCard';
import GymMap from '../components/GymMap';

const GymListing = () => {
  const { 
    gyms, 
    filters, 
    setSearchQuery, 
    setMaxPrice, 
    setMinRating,
    isLoading,
    error,
    fetchGyms
  } = useContext(GymContext);

  const [cityInput, setCityInput] = useState('New York');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'map'

  const handleCitySearch = (e) => {
    e.preventDefault();
    if (cityInput.trim()) {
      fetchGyms(cityInput);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8 min-h-screen">
      
      {/* Sidebar Filters */}
      <aside className="w-full md:w-72 shrink-0">
        <div className="bg-[var(--color-card)] rounded-xl border border-[var(--color-border)] p-5 sticky top-24">
          <div className="flex items-center gap-2 font-bold text-xl mb-6 pb-4 border-b border-[var(--color-border)] text-white">
            <SlidersHorizontal size={20} className="text-[var(--color-primary)]" />
            Find & Filter
          </div>

          <div className="space-y-6">
            
            {/* API City Fetch */}
            <form onSubmit={handleCitySearch}>
              <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-2">Change City</label>
              <div className="flex bg-[var(--color-dark)] border border-[var(--color-border)] rounded-lg focus-within:border-[var(--color-primary)] transition-colors overflow-hidden">
                <input 
                  type="text" 
                  placeholder="Enter a city (e.g. London)"
                  value={cityInput}
                  onChange={(e) => setCityInput(e.target.value)}
                  className="w-full bg-transparent px-3 py-2 text-white outline-none text-sm"
                />
                <button type="submit" className="px-3 bg-[var(--color-primary)]/10 text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-colors">
                  <SearchIcon size={16} />
                </button>
              </div>
            </form>

            <div className="my-4 border-b border-[var(--color-border)]"></div>

            {/* Local Search Filter */}
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-2">Filter Name</label>
              <input 
                type="text" 
                placeholder="Find within results..."
                value={filters.searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[var(--color-dark)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[var(--color-primary)] transition-colors text-sm"
              />
            </div>

            {/* Price Range Filter */}
            <div>
              <div className="flex justify-between items-center mb-2">
                 <label className="block text-sm font-medium text-[var(--color-text-muted)]">Max Price / mo</label>
                 <span className="text-[var(--color-primary)] font-semibold">${filters.maxPrice}</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="250"
                step="5"
                value={filters.maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                className="w-full accent-[var(--color-primary)] h-1 bg-[var(--color-border)] rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-[var(--color-text-muted)] mt-1">
                <span>$10</span>
                <span>$250+</span>
              </div>
            </div>

            {/* Rating Filter */}
            <div>
               <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-2">Minimum Rating</label>
               <select 
                 value={filters.minRating}
                 onChange={(e) => setMinRating(parseFloat(e.target.value))}
                 className="w-full bg-[var(--color-dark)] border border-[var(--color-border)] rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-[var(--color-primary)] transition-colors text-sm appearance-none cursor-pointer"
               >
                 <option value="0">Any Rating</option>
                 <option value="3">3.0 Stars & Up</option>
                 <option value="4">4.0 Stars & Up</option>
                 <option value="4.5">4.5 Stars & Up</option>
               </select>
            </div>
            
            <button 
              onClick={() => { setSearchQuery(''); setMaxPrice(250); setMinRating(0); }}
              className="w-full mt-4 py-2 text-sm text-[var(--color-text-muted)] hover:text-white transition-colors underline mb-2"
            >
              Reset Filters
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0">
        {/* Header Row with Toggle */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white">Discover Gyms</h2>
            {!isLoading && !error && (
              <p className="text-sm text-[var(--color-text-muted)] mt-1">
                Showing <span className="font-bold text-white">{gyms.length}</span> results
              </p>
            )}
          </div>
          
          {/* Grid / Map Toggle */}
          <div className="flex items-center bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl p-1 gap-1">
            <button
              onClick={() => setViewMode('grid')}
              title="Grid View"
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                viewMode === 'grid'
                  ? 'bg-[var(--color-primary)] text-white shadow-md'
                  : 'text-[var(--color-text-muted)] hover:text-white'
              }`}
            >
              <LayoutGrid size={16} />
              <span className="hidden sm:inline">Grid</span>
            </button>
            <button
              onClick={() => setViewMode('map')}
              title="Map View"
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                viewMode === 'map'
                  ? 'bg-[var(--color-primary)] text-white shadow-md'
                  : 'text-[var(--color-text-muted)] hover:text-white'
              }`}
            >
              <Map size={16} />
              <span className="hidden sm:inline">Map</span>
            </button>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-6 rounded-xl flex items-center gap-4 mb-6">
            <AlertCircle size={32} />
            <div>
               <h3 className="font-bold text-lg">Communication Error</h3>
               <p>{error}</p>
            </div>
          </div>
        )}

        {/* Loading Skeletons */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
             {[1, 2, 3, 4, 5, 6].map(sk => (
               <div key={sk} className="bg-[var(--color-card)] rounded-xl h-[400px] border border-[var(--color-border)] overflow-hidden animate-pulse">
                 <div className="h-48 bg-gray-700/50"></div>
                 <div className="p-5">
                   <div className="h-6 bg-gray-700/50 rounded w-3/4 mb-4"></div>
                   <div className="h-4 bg-gray-700/50 rounded w-1/2 mb-6"></div>
                   <div className="flex gap-2 mb-6">
                      <div className="h-6 bg-gray-700/50 rounded w-16"></div>
                      <div className="h-6 bg-gray-700/50 rounded w-16"></div>
                   </div>
                   <div className="h-10 bg-gray-700/50 rounded w-full mt-auto"></div>
                 </div>
               </div>
             ))}
          </div>

        ) : gyms.length === 0 && !error ? (
          <div className="text-center py-20 bg-[var(--color-card)] rounded-xl border border-[var(--color-border)]">
             <MapPin size={48} className="mx-auto text-[var(--color-border)] mb-4" />
             <h3 className="text-xl font-bold text-white mb-2">No gyms found</h3>
             <p className="text-[var(--color-text-muted)]">Try adjusting your filters or changing the city.</p>
             <button 
                onClick={() => { setSearchQuery(''); setMaxPrice(250); setMinRating(0); }}
                className="mt-6 bg-[var(--color-primary)] text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-[var(--color-primary-focus)] transition-colors"
             >
                Clear All Filters
             </button>
          </div>

        ) : viewMode === 'map' ? (
          /* ---- MAP VIEW ---- */
          <GymMap gyms={gyms} />

        ) : (
          /* ---- GRID VIEW ---- */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {gyms.map(gym => (
              <GymCard key={gym.id} gym={gym} />
            ))}
          </div>
        )}
      </main>

    </div>
  );
};

export default GymListing;
