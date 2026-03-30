import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import GymListing from './pages/GymListing';
import GymDetail from './pages/GymDetail';
import Compare from './pages/Compare';
import { GymProvider } from './context/GymContext';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <Router>
      <AuthProvider>
        <GymProvider>
          <div className="min-h-screen bg-[var(--color-darker)] text-[var(--color-text-main)] flex flex-col font-sans">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/gyms" element={<GymListing />} />
                <Route path="/gyms/:id" element={<GymDetail />} />
                <Route path="/compare" element={<Compare />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/profile" element={<Profile />} />
              </Routes>
            </main>
          </div>
          <Toaster position="bottom-right" toastOptions={{
             style: {
               background: '#333',
               color: '#fff',
               border: '1px solid #444',
             }
          }}/>
        </GymProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
