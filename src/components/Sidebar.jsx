import React, { useState } from 'react';
import { 
  CheckSquare, 
  Calendar, 
  AlertTriangle, 
  CheckCircle, 
  Briefcase, 
  Heart, 
  BookOpen, 
  Lightbulb,
  X,
  Plus,
  Trash2,
  TrendingUp,
  Sun,
  Moon,
  FolderPlus
} from 'lucide-react';
import './Sidebar.css';

// Muted beautiful colors palette for project select
const WARM_PALETTE = [
  { name: '靜謐綠', value: 'var(--primary)' },
  { name: '赤陶紅', value: 'var(--color-clay)' },
  { name: '秋芥黃', value: 'var(--color-mustard)' },
  { name: '薄霧藍', value: 'var(--color-mist)' },
  { name: '暖柔紫', value: 'var(--color-lavender)' }
];

function Sidebar({ 
  activeFilter, 
  setActiveFilter, 
  tasks, 
  categories,
  onAddCategory,
  onDeleteCategory,
  isOpen,
  setIsOpen,
  darkMode,
  setDarkMode
}) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatColor, setNewCatColor] = useState(WARM_PALETTE[0].value);

  // Helper to count tasks for badge counts
  const countTasks = (filter) => {
    switch (filter) {
      case 'all':
        return tasks.length;
      case 'today':
        const todayStr = new Date().toISOString().split('T')[0];
        return tasks.filter(t => t.dueDate === todayStr && !t.completed).length;
      case 'high':
        return tasks.filter(t => t.priority === '高' && !t.completed).length;
      case 'completed':
        return tasks.filter(t => t.completed).length;
      default:
        // By category
        return tasks.filter(t => t.category === filter && !t.completed).length;
    }
  };

  // Check if a category is system-defined
  const isSystemCategory = (catId) => {
    return ['工作', '生活', '學習', '靈感'].includes(catId);
  };

  // Get matching icon for default categories
  const getCategoryIcon = (catId) => {
    switch (catId) {
      case '工作': return Briefcase;
      case '生活': return Heart;
      case '學習': return BookOpen;
      case '靈感': return Lightbulb;
      default: return FolderPlus; // Default for custom folders
    }
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    onAddCategory({
      id: newCatName.trim(),
      name: newCatName.trim(),
      color: newCatColor
    });

    setNewCatName('');
    setShowAddForm(false);
  };

  // Calculate completion percentage
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const percentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      {/* Mobile Close Button */}
      <button className="sidebar-close-btn" onClick={() => setIsOpen(false)} aria-label="關閉選單">
        <X size={18} />
      </button>

      {/* Brand Header */}
      <div className="brand">
        <div className="brand-logo">
          <CheckSquare className="logo-icon" size={18} />
        </div>
        <div className="brand-info">
          <span className="brand-name">ZenTask</span>
          <span className="brand-tag">光陰手帳控制中心</span>
        </div>
      </div>

      <div className="sidebar-scrollable">
        {/* Navigation Section 1: Main Filters */}
        <div className="menu-section">
          <h4 className="menu-title">控制中心</h4>
          <ul className="menu-list">
            <li 
              className={`menu-item ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => { setActiveFilter('all'); setIsOpen(false); }}
            >
              <div className="menu-item-left">
                <CheckSquare size={16} />
                <span>全部便簽</span>
              </div>
              <span className="menu-badge">{countTasks('all')}</span>
            </li>
            <li 
              className={`menu-item ${activeFilter === 'today' ? 'active' : ''}`}
              onClick={() => { setActiveFilter('today'); setIsOpen(false); }}
            >
              <div className="menu-item-left">
                <Calendar size={16} style={{ color: 'var(--color-clay)' }} />
                <span>今日專注</span>
              </div>
              {countTasks('today') > 0 && (
                <span className="menu-badge today-badge">{countTasks('today')}</span>
              )}
            </li>
            <li 
              className={`menu-item ${activeFilter === 'high' ? 'active' : ''}`}
              onClick={() => { setActiveFilter('high'); setIsOpen(false); }}
            >
              <div className="menu-item-left">
                <AlertTriangle size={16} style={{ color: 'var(--color-mustard)' }} />
                <span>重中之重</span>
              </div>
              {countTasks('high') > 0 && (
                <span className="menu-badge urgent-badge">{countTasks('high')}</span>
              )}
            </li>
            <li 
              className={`menu-item ${activeFilter === 'completed' ? 'active' : ''}`}
              onClick={() => { setActiveFilter('completed'); setIsOpen(false); }}
            >
              <div className="menu-item-left">
                <CheckCircle size={16} style={{ color: 'var(--primary)' }} />
                <span>光陰足跡</span>
              </div>
              <span className="menu-badge completed-badge">{countTasks('completed')}</span>
            </li>
          </ul>
        </div>

        {/* Navigation Section 2: Categories / Projects */}
        <div className="menu-section">
          <div className="section-title-row">
            <h4 className="menu-title">專案分類</h4>
            <button 
              className="add-cat-toggle-btn"
              onClick={() => setShowAddForm(!showAddForm)}
              title="新增專案分類"
            >
              <Plus size={14} />
            </button>
          </div>

          {/* Form to add custom category */}
          {showAddForm && (
            <form onSubmit={handleAddSubmit} className="add-category-form animate-scale-in">
              <input 
                type="text"
                placeholder="專案名稱..."
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                className="add-cat-input"
                maxLength={10}
                required
                autoFocus
              />
              <div className="palette-row">
                {WARM_PALETTE.map(item => (
                  <button 
                    key={item.value}
                    type="button"
                    className={`palette-dot ${newCatColor === item.value ? 'selected' : ''}`}
                    style={{ backgroundColor: item.value }}
                    onClick={() => setNewCatColor(item.value)}
                    title={item.name}
                  />
                ))}
              </div>
              <div className="add-cat-btns">
                <button type="submit" className="add-cat-btn yes">確認</button>
                <button type="button" className="add-cat-btn no" onClick={() => setShowAddForm(false)}>取消</button>
              </div>
            </form>
          )}

          <ul className="menu-list">
            {categories.map((cat) => {
              const Icon = getCategoryIcon(cat.id);
              const isCustom = !isSystemCategory(cat.id);
              return (
                <li 
                  key={cat.id}
                  className={`menu-item cat-item ${activeFilter === cat.id ? 'active' : ''}`}
                >
                  <div className="menu-item-left" onClick={() => { setActiveFilter(cat.id); setIsOpen(false); }}>
                    <Icon size={16} style={{ color: cat.color }} />
                    <span>{cat.name}</span>
                  </div>
                  <div className="menu-item-right">
                    <span className="menu-badge" onClick={() => { setActiveFilter(cat.id); setIsOpen(false); }}>{countTasks(cat.id)}</span>
                    {isCustom && (
                      <button 
                        className="delete-cat-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteCategory(cat.id);
                        }}
                        title="刪除此分類"
                      >
                        <Trash2 size={12} />
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Sidebar Footer Mini-Stats Card */}
        <div className="sidebar-stats-card">
          <div className="stats-card-header">
            <span className="stats-card-title">手帳完成度</span>
            <span className="stats-card-percentage">{percentage}%</span>
          </div>
          <div className="stats-progress-track">
            <div 
              className="stats-progress-bar" 
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
          <div className="stats-card-desc">
            <TrendingUp size={12} className="desc-icon" />
            <span>今日已落筆 {completedTasks} / {totalTasks} 項目</span>
          </div>
        </div>
      </div>

      {/* Dark mode switch & Version Footer */}
      <div className="sidebar-footer">
        <button 
          className="dark-mode-toggle"
          onClick={() => setDarkMode(!darkMode)}
          title={darkMode ? "切換至 靜謐白晝" : "切換至 深夜書房"}
        >
          {darkMode ? (
            <>
              <Sun size={14} className="toggle-icon" />
              <span>靜謐白晝</span>
            </>
          ) : (
            <>
              <Moon size={14} className="toggle-icon" />
              <span>深夜書房</span>
            </>
          )}
        </button>
        <span className="version-tag">ZEN SYSTEM v1.1.0</span>
      </div>
    </aside>
  );
}

export default Sidebar;

