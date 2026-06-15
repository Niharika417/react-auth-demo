import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCmXaXOP3MIKYzGidctC-63MoJ3at6f7D8",
  authDomain: "react-auth-demo-41d07.firebaseapp.com",
  projectId: "react-auth-demo-41d07",
  storageBucket: "react-auth-demo-41d07.firebasestorage.app",
  messagingSenderId: "630090793655",
  appId: "1:630090793655:web:5b2d00248592fb1acc8332"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

export const googleLogin = async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    return result.user;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
};

export const googleLogout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Logout error:", error);
    throw error;
  }
};