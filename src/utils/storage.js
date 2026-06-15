// src/utils/storage.js
const TTL_24_HOURS = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

// Save user session to localStorage with timestamp
export const saveUserSession = (user) => {
  const session = {
    name: user.displayName,
    email: user.email,
    timestamp: Date.now()
  };
  localStorage.setItem('auth_session', JSON.stringify(session));
  console.log("Session saved to localStorage", session);
};

// Get user session from localStorage, check if expired
export const getUserSession = () => {
  const sessionData = localStorage.getItem('auth_session');
  if (!sessionData) return null;
  
  const session = JSON.parse(sessionData);
  const isExpired = Date.now() - session.timestamp > TTL_24_HOURS;
  
  if (isExpired) {
    console.log("Session expired (24 hours passed)");
    localStorage.removeItem('auth_session');
    return null;
  }
  
  console.log("Session valid", session);
  return session;
};

// Clear user session on logout
export const clearUserSession = () => {
  localStorage.removeItem('auth_session');
  console.log("Session cleared from localStorage");
};