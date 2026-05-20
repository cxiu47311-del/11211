import React, { useState, useEffect } from 'react';
import { Menu, Plus, Search, Calendar as CalendarIcon, User, Feather } from 'lucide-react';
import './Navbar.css';

function Navbar({ 
  searchQuery, 
  setSearchQuery, 
  onAddTaskClick, 
  setMobileSidebarOpen 
}) {
  const [formattedDate, setFormattedDate] = useState('');

  // Update date format on load
  useEffect(() => {
    const today = new Date();
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric', 
      weekday: 'long' 
    };
    // Traditional Chinese formatting
    setFormattedDate(today.toLocaleDateString('zh-TW', options));
  }, []);

  return (
    <header className="navbar">
      {/* Left side: Hamburger menu for RWD & Search input */}
      <div className="navbar-left">
        <button 
          className="mobile-menu-btn" 
          onClick={() => setMobileSidebarOpen(true)}
          aria-label="開啟選單"
        >
          <Menu size={18} />
        </button>

        <div className="search-container">
          <Search size={16} className="search-icon" />
          <input 
            type="text" 
            placeholder="搜尋任務、時光關鍵字..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button 
              className="search-clear-btn" 
              onClick={() => setSearchQuery('')}
            >
              清除
            </button>
          )}
        </div>
      </div>

      {/* Right side: Current Date, CTA button & Profile */}
      <div className="navbar-right">
        {/* Date Display */}
        <div className="date-display">
          <CalendarIcon size={13} className="date-icon" />
          <span className="date-text">{formattedDate}</span>
        </div>

        {/* CTA: Create task */}
        <button className="add-task-btn" onClick={onAddTaskClick}>
          <Plus size={14} className="btn-plus-icon" />
          <span className="btn-text">新增便簽</span>
        </button>

        {/* User indicator */}
        <div className="user-profile-badge">
          <div className="avatar-wrapper">
            <Feather size={14} className="avatar-placeholder" />
            <span className="user-status-dot"></span>
          </div>
          <div className="user-details">
            <span className="user-name">時光旅人</span>
            <span className="user-role">手帳筆耕者</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;

