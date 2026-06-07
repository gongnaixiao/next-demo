/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { User } from './types';
import LoginForm from './components/LoginForm';
import Dashboard from './components/Dashboard';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [sessionChecked, setSessionChecked] = useState(false);

  // Check saved session on mount
  useEffect(() => {
    const savedLocal = localStorage.getItem('saved_user_session');
    const savedSession = sessionStorage.getItem('saved_user_session');
    
    if (savedLocal) {
      try {
        setCurrentUser(JSON.parse(savedLocal));
      } catch (err) {
        console.error('Failed to parse local user session', err);
      }
    } else if (savedSession) {
      try {
        setCurrentUser(JSON.parse(savedSession));
      } catch (err) {
        console.error('Failed to parse session user session', err);
      }
    }
    setSessionChecked(true);
  }, []);

  // Handle successful login
  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
  };

  // Secure user logout
  const handleLogout = () => {
    const confirmLogout = window.confirm('您确定要退出当前账号的安全会话吗？');
    if (confirmLogout) {
      localStorage.removeItem('saved_user_session');
      sessionStorage.removeItem('saved_user_session');
      setCurrentUser(null);
    }
  };

  // Update current user state (e.g. from Profile edits)
  const handleUserUpdate = (updatedUser: User) => {
    setCurrentUser(updatedUser);
    
    // Update either storage that has session
    if (localStorage.getItem('saved_user_session')) {
      localStorage.setItem('saved_user_session', JSON.stringify(updatedUser));
    } else if (sessionStorage.getItem('saved_user_session')) {
      sessionStorage.setItem('saved_user_session', JSON.stringify(updatedUser));
    }
  };

  if (!sessionChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
          <p className="font-sans text-sm font-semibold text-gray-500">正在检查您的安全会话凭证...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50 transition-colors duration-300">
      {!currentUser ? (
        <LoginForm onLoginSuccess={handleLoginSuccess} />
      ) : (
        <Dashboard 
          currentUser={currentUser} 
          onLogout={handleLogout} 
          onUserUpdate={handleUserUpdate} 
        />
      )}
    </div>
  );
}
