import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Dumbbell, ArrowRight, AlertCircle } from 'lucide-react';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const res = await login(formData.email, formData.password);
    
    if (res.success) {
      navigate('/gyms');
    } else {
      setError(res.msg);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[var(--color-darker)] via-[var(--color-dark)] to-black/90">
      <div className="max-w-md w-full bg-[var(--color-card)]/50 backdrop-blur-xl border border-[var(--color-border)] rounded-3xl p-8 shadow-2xl relative overflow-hidden">
        
        {/* Decorative Gradients */}
        <div className="absolute -top-16 -right-16 w-32 h-32 bg-[var(--color-primary)]/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl"></div>

        <div className="text-center mb-8 relative z-10">
          <div className="mx-auto bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30 w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
             <Dumbbell className="text-[var(--color-primary)]" size={32} />
          </div>
          <h2 className="text-3xl font-extrabold text-white">Welcome Back</h2>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            Sign in to access your saved gyms and settings
          </p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-500 p-3 rounded-lg text-sm mb-6 flex items-center gap-2">
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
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
             <div className="flex justify-between items-center">
               <label className="text-sm font-medium text-[var(--color-text-muted)]">Password</label>
               <a href="#" className="text-xs text-[var(--color-primary)] hover:underline">Forgot?</a>
             </div>
            <input 
              type="password" required
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="mt-1 w-full bg-[#111] border border-[var(--color-border)] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit" disabled={loading}
            className="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg text-sm font-bold text-white bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-focus)] hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-primary)] transition-all disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : <span className="flex items-center gap-2">Log In <ArrowRight size={16} /></span>}
          </button>
        </form>
        
        <p className="mt-8 text-center text-sm text-[var(--color-text-muted)] relative z-10">
          New to FitLocator?{' '}
          <Link to="/signup" className="font-semibold text-[var(--color-primary)] hover:text-white transition-colors">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
