import { useState, useEffect } from 'react';
import { auth, googleLogin, googleLogout } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { saveUserSession, getUserSession, clearUserSession } from './utils/storage';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // First, check localStorage for existing session (supports page refresh)
    const savedSession = getUserSession();
    
    if (savedSession) {
      // Restore session from localStorage
      setUser(savedSession);
      setLoading(false);
    }
    
    // Listen to Firebase auth state changes
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const userData = {
          name: firebaseUser.displayName,
          email: firebaseUser.email
        };
        setUser(userData);
        // Save to localStorage with timestamp (TTL support)
        saveUserSession(firebaseUser);
      } else if (!savedSession) {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      const firebaseUser = await googleLogin();
      const userData = {
        name: firebaseUser.displayName,
        email: firebaseUser.email
      };
      setUser(userData);
      saveUserSession(firebaseUser);
    } catch (error) {
      alert("Login failed: " + error.message);
    }
  };

  const handleLogout = async () => {
    await googleLogout();
    clearUserSession();
    setUser(null);
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-md w-full">
        {!user ? (
          <>
            <h1 className="text-3xl font-bold mb-2 text-gray-800">React Auth Demo</h1>
            <p className="text-gray-600 mb-8">Sign in to access dashboard</p>
            <button
              onClick={handleLogin}
              className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Sign in with Google
            </button>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Dashboard</h1>
            <div className="space-y-4 mb-8 text-left">
              <div className="border-b pb-3">
                <label className="text-sm text-gray-500 font-semibold">NAME</label>
                <p className="text-xl font-medium text-gray-800">{user.name}</p>
              </div>
              <div className="border-b pb-3">
                <label className="text-sm text-gray-500 font-semibold">EMAIL</label>
                <p className="text-xl font-medium text-gray-800">{user.email}</p>
              </div>
              <div className="border-b pb-3">
                <label className="text-sm text-gray-500 font-semibold">SESSION TTL</label>
                <p className="text-sm font-medium text-gray-600">24 hours (auto-expires)</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default App;