import React, { useState, useEffect } from 'react';
import { X, Calendar, AlertTriangle } from 'lucide-react';
import './TaskFormModal.css';

function TaskFormModal({ 
  isOpen, 
  onClose, 
  onSave, 
  taskToEdit,
  categories = [],
  presetDate
}) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('工作');
  const [priority, setPriority] = useState('中');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');
  
  // Priorities list
  const priorities = ['低', '中', '高'];

  // Helper to map category colors to their light backgrounds
  const getCategoryActiveStyle = (catColor) => {
    if (!catColor) return {};
    let lightBg = 'rgba(255, 255, 255, 0.05)';
    if (catColor.includes('primary')) lightBg = 'var(--primary-light)';
    else if (catColor.includes('clay')) lightBg = 'var(--color-clay-light)';
    else if (catColor.includes('mustard')) lightBg = 'var(--color-mustard-light)';
    else if (catColor.includes('mist')) lightBg = 'var(--color-mist-light)';
    else if (catColor.includes('lavender')) lightBg = 'var(--color-lavender-light)';
    
    return {
      borderColor: catColor,
      color: catColor,
      background: lightBg,
      boxShadow: `0 0 10px rgba(var(--primary-rgb), 0.15)`
    };
  };

  // Sync state if editing a task
  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title || '');
      setDescription(taskToEdit.description || '');
      setCategory(taskToEdit.category || '工作');
      setPriority(taskToEdit.priority || '中');
      setDueDate(taskToEdit.dueDate || '');
    } else {
      // Default reset for adding task
      setTitle('');
      setDescription('');
      setCategory(categories[0]?.id || '工作');
      setPriority('中');
      // Default to presetDate if available, otherwise today's date
      const todayStr = presetDate || new Date().toISOString().split('T')[0];
      setDueDate(todayStr);
    }
    setError('');
  }, [taskToEdit, isOpen, presetDate, categories]);

  // Handle Save
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setError('請輸入任務標題！');
      return;
    }

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      dueDate,
    };

    if (taskToEdit) {
      taskData.id = taskToEdit.id;
      taskData.completed = taskToEdit.completed;
    }

    onSave(taskData);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-container glass-panel animate-scale-in" role="dialog" aria-modal="true">
        {/* Header */}
        <div className="modal-header">
          <h2 className="modal-title">
            {taskToEdit ? '✏️ 編輯任務規格' : '🚀 建立全新任務'}
          </h2>
          <button className="modal-close-btn" onClick={onClose} aria-label="關閉視窗">
            <X size={18} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="modal-form">
          {error && (
            <div className="form-error-banner">
              <AlertTriangle size={14} className="err-icon" />
              <span>{error}</span>
            </div>
          )}

          {/* Title input */}
          <div className="form-group">
            <label className="form-label" htmlFor="task-title-input">任務名稱 *</label>
            <input 
              id="task-title-input"
              type="text" 
              placeholder="例如：整理專案代碼、運動 30 分鐘..." 
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (e.target.value.trim()) setError('');
              }}
              className="form-input text-input"
              maxLength={40}
              autoFocus
            />
          </div>

          {/* Description input */}
          <div className="form-group">
            <label className="form-label" htmlFor="task-desc-input">詳細描述 (選填)</label>
            <textarea 
              id="task-desc-input"
              placeholder="提供更詳細的步驟、說明或補充連結..." 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="form-input textarea-input"
              rows={3}
            />
          </div>

          {/* Category selection */}
          <div className="form-group">
            <label className="form-label">選擇分類</label>
            <div className="pills-grid">
              {categories.map(cat => {
                const isActive = category === cat.id;
                return (
                  <button 
                    key={cat.id}
                    type="button"
                    className={`pill-btn cat-pill ${isActive ? 'active' : ''}`}
                    style={isActive ? getCategoryActiveStyle(cat.color) : {}}
                    onClick={() => setCategory(cat.id)}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Priority selection */}
          <div className="form-group">
            <label className="form-label">優先程度</label>
            <div className="pills-grid">
              {priorities.map(prio => (
                <button 
                  key={prio}
                  type="button"
                  className={`pill-btn priority-pill ${priority === prio ? 'active-priority-' + prio : ''}`}
                  onClick={() => setPriority(prio)}
                >
                  {prio}優先
                </button>
              ))}
            </div>
          </div>

          {/* Due date input */}
          <div className="form-group">
            <label className="form-label" htmlFor="task-date-input">截止日期</label>
            <div className="date-input-wrapper">
              <Calendar size={16} className="input-calendar-icon" />
              <input 
                id="task-date-input"
                type="date" 
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="form-input date-input"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="modal-actions">
            <button type="button" className="modal-btn cancel-btn" onClick={onClose}>
              取消返回
            </button>
            <button type="submit" className="modal-btn submit-btn">
              {taskToEdit ? '確認更新規格' : '確認建立任務'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskFormModal;
