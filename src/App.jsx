import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import DashboardStats from './components/DashboardStats';
import TaskCard from './components/TaskCard';
import TaskFormModal from './components/TaskFormModal';
import CalendarView from './components/CalendarView';
import { ClipboardList, Search, List, Calendar as CalendarIcon, Sparkles } from 'lucide-react';
import './App.css';

// Initial default categories
const DEFAULT_CATEGORIES = [
  { id: '工作', name: '工作任務', color: 'var(--color-mist)' },
  { id: '生活', name: '生活日常', color: 'var(--color-mustard)' },
  { id: '學習', name: '自我提升', color: 'var(--primary)' },
  { id: '靈感', name: '靈感備忘', color: 'var(--color-clay)' }
];

// Initial preloaded tasks for impressive presentation
const INITIAL_TASKS = [
  {
    id: 'task-1',
    title: '🌿 探索手帳待辦控制中心與文青設計系統',
    description: '熟悉溫潤的森林綠主題、格線紙背景，點擊右上角「新增任務」體驗細緻的手帳填寫彈窗！',
    category: '學習',
    priority: '高',
    dueDate: new Date().toISOString().split('T')[0], // Today
    completed: false
  },
  {
    id: 'task-2',
    title: '☕ 整理本週寫作進度與生活紀錄',
    description: '回顧這週所有已完成的待辦項目，將碎屑般的日常彙整成文字，為下週的生活留白。',
    category: '工作',
    priority: '高',
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    completed: true
  },
  {
    id: 'task-3',
    title: '🧘 每日正念靜坐冥想 15 分鐘',
    description: '深長而平穩地呼吸，釋放生活的緊繃感，在溫潤的文字與時光中，為心靈做一次安靜的調頻。',
    category: '生活',
    priority: '低',
    dueDate: new Date().toISOString().split('T')[0], // Today
    completed: false
  },
  {
    id: 'task-4',
    title: '📖 閱讀《瓦爾登湖》與手記整理',
    description: '在湖畔的寂靜中體會簡約生活的真諦，摘錄關於時間、大自然與靈魂的段落，並記錄在手帳中。',
    category: '靈感',
    priority: '中',
    dueDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0], // 3 days later
    completed: false
  }
];

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('zentask-tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('zentask-categories');
    return saved ? JSON.parse(saved) : DEFAULT_CATEGORIES;
  });

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('zentask-darkmode');
    return saved === 'true';
  });

  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'calendar'
  const [selectedDate, setSelectedDate] = useState(null); // String YYYY-MM-DD for adding task

  // Sync tasks to LocalStorage
  useEffect(() => {
    localStorage.setItem('zentask-tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Sync categories to LocalStorage
  useEffect(() => {
    localStorage.setItem('zentask-categories', JSON.stringify(categories));
  }, [categories]);

  // Sync Dark Mode class to HTML tag
  useEffect(() => {
    localStorage.setItem('zentask-darkmode', darkMode);
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // CRUD handlers
  const handleAddTaskClick = () => {
    setEditingTask(null);
    setSelectedDate(null);
    setModalOpen(true);
  };

  const handleEditTaskClick = (task) => {
    setEditingTask(task);
    setSelectedDate(null);
    setModalOpen(true);
  };

  const handleSaveTask = (taskData) => {
    if (editingTask) {
      // Edit mode
      setTasks(prev => prev.map(t => t.id === taskData.id ? taskData : t));
    } else {
      // Add mode
      const newTask = {
        ...taskData,
        id: `task-${Date.now()}`,
        completed: false
      };
      setTasks(prev => [newTask, ...prev]);
    }
    setModalOpen(false);
    setEditingTask(null);
    setSelectedDate(null);
  };

  const handleDeleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const handleToggleComplete = (id) => {
    setTasks(prev => prev.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  // Categories Handlers
  const handleAddCategory = (newCat) => {
    if (categories.some(c => c.id === newCat.id)) return; // Prevent duplicate id
    setCategories(prev => [...prev, newCat]);
  };

  const handleDeleteCategory = (catId) => {
    // Delete custom category
    setCategories(prev => prev.filter(c => c.id !== catId));
    // Tasks in deleted category fall back to default '工作'
    setTasks(prev => prev.map(t => t.category === catId ? { ...t, category: '工作' } : t));
    // Reset filter if active filter was deleted
    if (activeFilter === catId) {
      setActiveFilter('all');
    }
  };

  // Filter & Search matching logic
  const getFilteredTasks = () => {
    return tasks.filter(task => {
      // 1. Text Search matching
      const matchesSearch = searchQuery.trim() === '' || 
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (!matchesSearch) return false;

      // 2. Navigation Filters matching
      const todayStr = new Date().toISOString().split('T')[0];
      switch (activeFilter) {
        case 'all':
          return true;
        case 'today':
          return task.dueDate === todayStr && !task.completed;
        case 'high':
          return task.priority === '高' && !task.completed;
        case 'completed':
          return task.completed;
        default:
          // Filter by category: 工作, 生活, 學習, 靈感 + 自訂分類
          return task.category === activeFilter;
      }
    });
  };

  const filteredTasks = getFilteredTasks();

  // Get active filter title in Chinese
  const getFilterTitle = () => {
    switch (activeFilter) {
      case 'all': return '時光便簽集';
      case 'today': return '今日專注事宜';
      case 'high': return '重中之重任務';
      case 'completed': return '光陰足跡紀錄';
      default: return `專案：「${activeFilter}」`;
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar Overlay backdrop (Mobile RWD toggle) */}
      {mobileSidebarOpen && (
        <div 
          className="sidebar-backdrop" 
          onClick={() => setMobileSidebarOpen(false)}
        ></div>
      )}

      {/* Left Sidebar column */}
      <div className={`sidebar-area ${mobileSidebarOpen ? 'open' : ''}`}>
        <Sidebar 
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          tasks={tasks}
          categories={categories}
          onAddCategory={handleAddCategory}
          onDeleteCategory={handleDeleteCategory}
          isOpen={mobileSidebarOpen}
          setIsOpen={setMobileSidebarOpen}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
      </div>

      {/* Top Navbar row */}
      <div className="navbar-area">
        <Navbar 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onAddTaskClick={handleAddTaskClick}
          setMobileSidebarOpen={setMobileSidebarOpen}
        />
      </div>

      {/* Main Content scrollable pane */}
      <main className="main-content">
        {/* Core statistical dashboard */}
        <DashboardStats tasks={tasks} />

        {/* Section divider and title */}
        <div className="content-body">
          <div className="section-header">
            <div className="section-header-left">
              <h2 className="section-title">
                <ClipboardList size={22} style={{ color: 'var(--primary)' }} />
                <span>{getFilterTitle()}</span>
              </h2>
              <span className="section-subtitle">
                在寧靜的刻度下，共有 {filteredTasks.length} 個待辦項目
              </span>
            </div>

            {/* View Mode Toggle Switch */}
            <div className="view-toggle-container">
              <button 
                className={`view-toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
                title="切換至 清單條目視圖"
              >
                <List size={14} />
                <span>清單清單</span>
              </button>
              <button 
                className={`view-toggle-btn ${viewMode === 'calendar' ? 'active' : ''}`}
                onClick={() => setViewMode('calendar')}
                title="切換至 精緻月曆視圖"
              >
                <CalendarIcon size={14} />
                <span>行事曆</span>
              </button>
            </div>
            
            {/* Quick stats on matches */}
            {searchQuery && (
              <div className="search-query-badge animate-fade-in" style={{
                fontSize: '12px',
                padding: '6px 12px',
                background: 'var(--primary-light)',
                border: '1px solid var(--border-color)',
                borderRadius: '6px',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}>
                <Search size={12} />
                <span>搜尋結果：「{searchQuery}」</span>
              </div>
            )}
          </div>

          {/* Dynamic list / calendar rendering */}
          {viewMode === 'calendar' ? (
            <CalendarView 
              tasks={tasks}
              categories={categories}
              onAddTaskOnDate={(dateStr) => {
                setSelectedDate(dateStr);
                setEditingTask(null);
                setModalOpen(true);
              }}
              onEditTaskClick={handleEditTaskClick}
              onToggleComplete={handleToggleComplete}
            />
          ) : (
            filteredTasks.length > 0 ? (
              <div className="tasks-grid">
                {filteredTasks.map(task => (
                  <TaskCard 
                    key={task.id}
                    task={task}
                    categories={categories}
                    onToggleComplete={handleToggleComplete}
                    onEditClick={handleEditTaskClick}
                    onDeleteClick={handleDeleteTask}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state animate-scale-in">
                <ClipboardList className="empty-state-icon" />
                <h3>時光正好，無事繁雜</h3>
                <p>
                  {searchQuery 
                    ? '沒有找到符合關鍵字搜尋的任務，請試著換個詞彙或清除搜尋條件。' 
                    : '此分類下目前是清空靜雅的。點擊下方按鈕或右上角新增任務，寫下今天的新篇章！'}
                </p>
                {!searchQuery && (
                  <button className="empty-state-btn" onClick={handleAddTaskClick}>
                    書寫第一個任務
                  </button>
                )}
              </div>
            )
          )}
        </div>
      </main>

      {/* Floating Add/Edit Glass Form Modal */}
      <TaskFormModal 
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingTask(null);
          setSelectedDate(null);
        }}
        onSave={handleSaveTask}
        taskToEdit={editingTask}
        categories={categories}
        presetDate={selectedDate}
      />
    </div>
  );
}

export default App;

