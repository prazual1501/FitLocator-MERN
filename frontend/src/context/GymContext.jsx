import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { AuthContext } from './AuthContext';

export const GymContext = createContext();

export const GymProvider = ({ children }) => {
  const { isAuthenticated, token } = useContext(AuthContext);

  const [gyms, setGyms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [compareList, setCompareList] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  
  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState(250);
  const [minRating, setMinRating] = useState(0);

  const fetchGyms = async (city = 'New York') => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await axios.get(`http://localhost:5000/api/gyms?city=${city}`);
      setGyms(res.data);
    } catch (err) {
      setError('Failed to load authentic gyms from the server.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Fetch real API data on initialization
    fetchGyms();
  }, []);

  // Sync Wishlist with MongoDB when Auth state changes
  useEffect(() => {
    if (isAuthenticated && token) {
      axios.get('http://localhost:5000/api/user/wishlist', {
         headers: { 'x-auth-token': token }
      })
      .then(res => {
        // Filter out any legacy string entries automatically
        const validGyms = res.data.filter(g => g && typeof g === 'object' && g.id);
        setWishlist(validGyms);
      })
      .catch(err => console.error("Could not fetch User Wishlist", err));
    } else {
      setWishlist([]); // Clear if user logs out
    }
  }, [isAuthenticated, token]);

  const toggleCompare = (gym) => {
    setCompareList(prev => 
      prev.find(item => item.id === gym.id)
        ? prev.filter(item => item.id !== gym.id)
        : [...prev, gym]
    );
  };

  const toggleWishlist = async (gym) => {
    const isSaved = wishlist.some(g => g?.id === gym.id);
    
    // Optimistic UI update instantly for the user
    setWishlist(prev => isSaved ? prev.filter(g => g.id !== gym.id) : [...prev, gym]);

    // Persistent Sync with MongoDB
    if (isAuthenticated && token) {
      try {
        const config = { headers: { 'x-auth-token': token } };
        if (isSaved) {
          await axios.delete(`http://localhost:5000/api/user/wishlist/${gym.id}`, config);
          toast.success('Removed from wishlist');
        } else {
          await axios.post('http://localhost:5000/api/user/wishlist', { gym }, config);
          toast.success('Saved to Profile! ❤️');
        }
      } catch (err) {
        const status = err.response?.status;
        const msg = err.response?.data?.msg || '';

        if (status === 400 && msg.includes('already in wishlist')) {
          // Old string entry exists in DB — just keep the gym in local state, don't rollback
          toast.success('Already saved! ❤️');
          return;
        } else if (status === 401) {
          toast.error('Session expired. Please log in again.');
        } else {
          toast.error('Something went wrong. Please try again.');
        }
        // Rollback optimistic update
        setWishlist(prev => isSaved ? [...prev, gym] : prev.filter(g => g.id !== gym.id));
      }
    } else {
      toast.error('Log in to save gyms permanently!');
      // Revert optimistic addition if unauthenticated
      setWishlist(prev => prev.filter(g => g.id !== gym.id));
    }
  };

  const filteredGyms = gyms.filter(gym => {
    const matchesSearch = gym.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (gym.location && gym.location.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesPrice = gym.price <= maxPrice;
    const matchesRating = gym.rating >= minRating;
    return matchesSearch && matchesPrice && matchesRating;
  });

  return (
    <GymContext.Provider value={{
      gyms: filteredGyms,
      allGyms: gyms,
      isLoading,
      error,
      fetchGyms,
      compareList,
      toggleCompare,
      wishlist,
      toggleWishlist,
      filters: { searchQuery, maxPrice, minRating },
      setSearchQuery,
      setMaxPrice,
      setMinRating
    }}>
      {children}
    </GymContext.Provider>
  );
};
