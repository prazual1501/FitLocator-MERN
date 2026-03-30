import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Dumbbell, ArrowRight, AlertCircle } from 'lucide-react';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // Quick validation
    if(formData.password.length < 6) {
       setError('Password must be at least 6 characters');
       setLoading(false);
       return;
    }

    const res = await register(formData.name, formData.email, formData.password);
    
    if (res.success) {
      navigate('/gyms'); // Redirect to exploring immediately!
    } else {
      setError(res.msg);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[var(--color-darker)] via-[var(--color-dark)] to-black/90">
      <div className="max-w-md w-full bg-[var(--color-card)]/50 backdrop-blur-xl border border-[var(--color-border)] rounded-3xl p-8 shadow-2xl relative overflow-hidden">
        
        {/* Decorative Gradients */}
        <div className="absolute -top-16 -left-16 w-32 h-32 bg-[var(--color-primary)]/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-16 -right-16 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl"></div>

        <div className="text-center mb-8 relative z-10">
          <div className="mx-auto bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30 w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
             <Dumbbell className="text-[var(--color-primary)]" size={32} />
          </div>
          <h2 className="text-3xl font-extrabold text-white">Join the Club</h2>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            Create an account to start tracking your fitness journey.
          </p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-500 p-3 rounded-lg text-sm mb-6 flex items-center gap-2">
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
          <div>
            <label className="text-sm font-medium text-[var(--color-text-muted)]">Full Name</label>
            <input 
              type="text" required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="mt-1 w-full bg-[#111] border border-[var(--color-border)] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-[var(--color-text-muted)]">Email Address</label>
            <input 
              type="email" required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="mt-1 w-full bg-[#111] border border-[var(--color-border)] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all"
              placeholder="you@email.com"
            />
          </div>
          
          <div>
             <label className="text-sm font-medium text-[var(--color-text-muted)]">Secure Password</label>
            <input 
              type="password" required
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="mt-1 w-full bg-[#111] border border-[var(--color-border)] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all"
              placeholder="At least 6 characters"
            />
          </div>

          <button 
            type="submit" disabled={loading}
            className="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg text-sm font-bold text-white bg-[var(--color-dark)] hover:bg-[#333] border border-[var(--color-border)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-primary)] transition-all disabled:opacity-50"
          >
            {loading ? 'Registering...' : <span className="flex items-center gap-2">Create Account <ArrowRight size={16} /></span>}
          </button>
        </form>
        
        <p className="mt-8 text-center text-sm text-[var(--color-text-muted)] relative z-10">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-white underline hover:text-[var(--color-primary)] transition-colors">
            Log in here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
