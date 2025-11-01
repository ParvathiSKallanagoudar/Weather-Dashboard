// src/components/AuthButton.jsx
import React from "react";
import { signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider } from "../firebase";
import { useAuthState } from "react-firebase-hooks/auth";

export default function AuthButton() {
  const [user, loading, error] = useAuthState(auth);

  const handleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (e) {
      console.error("Sign in error", e);
      alert("Sign in failed — check console for details.");
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.error("Sign out error", e);
    }
  };

  if (loading) return <div style={{ padding: 8 }}>Authenticating…</div>;
  if (error) return <div style={{ color: "red" }}>Auth error</div>;

  if (user) {
    return (
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <img src={user.photoURL} alt="avatar" style={{ width: 32, borderRadius: 16 }} />
        <span style={{ fontSize: 14 }}>{user.displayName}</span>
        <button onClick={handleSignOut} className="search-btn" style={{ marginLeft: 8 }}>
          Sign out
        </button>
      </div>
    );
  }

  return (
    <button onClick={handleSignIn} className="search-btn">
      Sign in with Google
    </button>
  );
}
