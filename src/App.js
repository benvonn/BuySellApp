import React, { useState, useEffect } from 'react';
import './App.css';
import './component-styling/MainContent.css';
import './component-styling/sell-form.css';
import './component-styling/login-form.css';
import './component-styling/signup-form.css';
import './component-styling/user-items.css';
import './component-styling/item-detail.css';
import './component-styling/user-minibox.css';
import './component-styling/user-profile.css';
import MainContent from './components/content-container/MainContent';
import UserMenu from './components/UserProfile/UserMinibox';
import { API_BASE_URL } from './config/api';

function App() {
  const [userData, setUserData] = useState(undefined);

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) {
      try {
        setUserData(JSON.parse(stored));
      } catch (e) {
        localStorage.removeItem('user');
        setUserData(null);
      }
    } else {
      setUserData(null);
    }
  }, []);

  const updateUserData = (nextUser) => {
    if (nextUser) {
      localStorage.setItem('user', JSON.stringify(nextUser));
    } else {
      localStorage.removeItem('user');
    }
    setUserData(nextUser);
  };

  const handleLogout = async () => {
    try {
      await fetch(`${API_BASE_URL}/user/logout`, {
        method: 'POST',
        credentials: 'include',
      });
    } catch (err) {
      console.error('Error logging out:', err);
    } finally {
      updateUserData(null);
    }
  };

  return (
    <div className="App">
      <header className="header">
        {userData === undefined ? null : !userData ? (
          <UserMenu setUserData={updateUserData} />
        ) : (
          <section className="header-user" data-testid="header-user">
            <h4>Welcome, {userData.username || 'User'}</h4>
            <button
              type="button"
              onClick={handleLogout}
              data-testid="logout-btn"
            >
              Logout
            </button>
          </section>
        )}
      </header>
      <main className="content">
        <MainContent userData={userData} onUpdateUser={updateUserData} />
      </main>
    </div>
  );
}

export default App;
