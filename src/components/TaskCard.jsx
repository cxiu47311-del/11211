import React, { useState } from 'react';
import { Edit2, Trash2, Calendar, CheckSquare, Square, Check, AlertCircle } from 'lucide-react';
import './TaskCard.css';

function TaskCard({ 
  task, 
  categories = [],
  onToggleComplete, 
  onEditClick, 
  onDeleteClick 
}) {
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

  // Check if overdue
  const isOverdue = () => {
    if (task.completed || !task.dueDate) return false;
    const todayStr = new Date().toISOString().split('T')[0];
    return task.dueDate < todayStr;
  };

  // Get Priority class & color
  const getPriorityInfo = () => {
    switch (task.priority) {
      case '高':
        return { className: 'priority-high', label: '高優先' };
      case '中':
        return { className: 'priority-medium', label: '中優先' };
      case '低':
        return { className: 'priority-low', label: '低優先' };
      default:
        return { className: 'priority-low', label: '低優先' };
    }
  };

  // Dynamic tag styling matching light/dark fills
  const getCategoryTagStyle = () => {
    const catObj = categories.find(c => c.id === task.category);
    if (!catObj) return {};
    
    const catColor = catObj.color;
    let lightBg = 'rgba(255, 255, 255, 0.05)';
    if (catColor.includes('primary')) lightBg = 'var(--primary-light)';
    else if (catColor.includes('clay')) lightBg = 'var(--color-clay-light)';
    else if (catColor.includes('mustard')) lightBg = 'var(--color-mustard-light)';
    else if (catColor.includes('mist')) lightBg = 'var(--color-mist-light)';
    else if (catColor.includes('lavender')) lightBg = 'var(--color-lavender-light)';
    
    return {
      color: catColor,
      borderColor: catColor,
      border: `1px solid ${catColor}`,
      background: lightBg
    };
  };

  const priorityInfo = getPriorityInfo();

  return (
    <div className={`task-card glass-panel ${task.completed ? 'completed' : ''} ${isOverdue() ? 'overdue' : ''}`}>
      {/* Top row: Checkbox, Title & Actions */}
      <div className="task-card-header">
        <button 
          className={`checkbox-btn ${task.completed ? 'checked' : ''}`}
          onClick={() => onToggleComplete(task.id)}
          aria-label={task.completed ? "標示為未完成" : "標示為已完成"}
        >
          {task.completed ? <Check size={14} className="check-icon" /> : null}
        </button>

        <h3 className="task-title" onClick={() => onToggleComplete(task.id)}>
          {task.title}
        </h3>

        {/* Action icons */}
        <div className="task-actions">
          {!task.completed && (
            <button 
              className="action-btn edit-btn" 
              onClick={() => onEditClick(task)}
              title="編輯任務"
            >
              <Edit2 size={14} />
            </button>
          )}
          <button 
            className="action-btn delete-btn" 
            onClick={() => setShowConfirmDelete(true)}
            title="刪除任務"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Task Description */}
      <p className="task-desc">{task.description || '無詳細描述...'}</p>

      {/* Task Details Footer: Tags & Due Date */}
      <div className="task-card-footer">
        <div className="task-tags">
          {/* Category Tag */}
          <span 
            className="task-tag category-tag"
            style={getCategoryTagStyle()}
          >
            {task.category}
          </span>

          {/* Priority Tag */}
          <span className={`task-tag priority-tag ${priorityInfo.className}`}>
            {priorityInfo.label}
          </span>
        </div>

        {/* Due Date Indicator */}
        {task.dueDate && (
          <div className={`due-date-badge ${isOverdue() ? 'date-alert' : ''}`}>
            {isOverdue() ? (
              <AlertCircle size={12} className="alert-svg" />
            ) : (
              <Calendar size={12} />
            )}
            <span className="due-date-text">
              {isOverdue() ? '已逾期: ' : ''}{task.dueDate}
            </span>
          </div>
        )}
      </div>

      {/* Confirm Delete Screen (Slide-in drawer inside the card itself for extra premium UX!) */}
      {showConfirmDelete && (
        <div className="delete-confirm-overlay">
          <span className="confirm-text">確定刪除此任務？</span>
          <div className="confirm-btns">
            <button 
              className="confirm-btn yes-btn" 
              onClick={() => {
                onDeleteClick(task.id);
                setShowConfirmDelete(false);
              }}
            >
              確定
            </button>
            <button 
              className="confirm-btn no-btn" 
              onClick={() => setShowConfirmDelete(false)}
            >
              取消
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TaskCard;
