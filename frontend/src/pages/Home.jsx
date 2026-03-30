import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Loader } from 'lucide-react';
import { GymContext } from '../context/GymContext';
import GymCard from '../components/GymCard';

const Home = () => {
  const { allGyms, isLoading, fetchGyms } = useContext(GymContext);
  const [cityInput, setCityInput] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (cityInput.trim()) {
      fetchGyms(cityInput);
      navigate('/gyms');
    } else {
      navigate('/gyms');
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--color-primary)]/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--color-darker)]" />
        </div>

        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-white via-gray-200 to-[var(--color-text-muted)] bg-clip-text text-transparent transform transition-all duration-700 hover:scale-[1.02]">
            Find Your Perfect
            <br />
            <span className="text-[var(--color-primary)] bg-none bg-clip-border">Fitness Home</span>
          </h1>
          
          <p className="text-lg md:text-xl text-[var(--color-text-muted)] max-w-2xl mb-12">
            Discover, compare, and join the best gyms in your city. Stop guessing and start progressing with FitLocator's comprehensive fitness directory.
          </p>

          <form 
            onSubmit={handleSearch}
            className="w-full max-w-2xl bg-[var(--color-card)]/80 backdrop-blur-xl border border-[var(--color-border)] p-2 rounded-2xl flex flex-col md:flex-row gap-2 shadow-2xl shadow-[var(--color-primary)]/5"
          >
            <div className="flex-1 flex items-center bg-[var(--color-dark)] rounded-xl px-4 py-3 relative">
              <Search className="text-[var(--color-text-muted)] w-5 h-5 absolute left-4" />
              <input 
                type="text" 
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                placeholder="Enter your city to find gyms (e.g. Paris)..." 
                className="w-full bg-transparent border-none outline-none text-white pl-8 placeholder:text-[var(--color-text-muted)]"
              />
            </div>
            <button 
              type="submit"
              className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-focus)] hover:brightness-110 text-white font-semibold py-3 md:py-4 px-8 rounded-xl transition-all shadow-lg hover:shadow-[var(--color-primary)]/40 flex items-center justify-center gap-2"
            >
              Explore <ArrowRight size={18} />
            </button>
          </form>

          <div className="flex gap-12 mt-20 text-[var(--color-text-muted)] border-t border-[var(--color-border)] pt-12 text-center container sm:w-auto">
             <div><h4 className="text-3xl font-bold text-white mb-1">5k+</h4><p className="text-sm uppercase tracking-wider">Global Gyms</p></div>
             <div><h4 className="text-3xl font-bold text-white mb-1">Authentic</h4><p className="text-sm uppercase tracking-wider">Live Maps Data</p></div>
             <div><h4 className="text-3xl font-bold text-white mb-1">100%</h4><p className="text-sm uppercase tracking-wider">Free to use</p></div>
          </div>
        </div>
      </section>

      {/* Featured Gyms Section */}
      <section className="py-20 bg-[var(--color-dark)]">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Featured Fitness Centers</h2>
              <p className="text-[var(--color-text-muted)]">Top-rated authentic gyms discovered near your region.</p>
            </div>
            <Link to="/gyms" className="hidden sm:flex text-[var(--color-primary)] hover:text-[var(--color-primary-focus)] font-medium items-center gap-1 transition-colors group">
              View All <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          {isLoading ? (
             <div className="flex justify-center items-center h-48 py-20 text-[var(--color-primary)]">
                <Loader className="animate-spin" size={48} />
             </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {allGyms.slice(0, 4).map(gym => (
                 <GymCard key={gym.id} gym={gym} />
              ))}
            </div>
          )}
          
          <div className="mt-8 text-center sm:hidden">
            <Link to="/gyms" className="inline-flex text-[var(--color-primary)] font-medium items-center gap-1">
              View All Gyms <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
