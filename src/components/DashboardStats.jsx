import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Clock, 
  AlertTriangle, 
  Sparkles, 
  CheckCircle,
  FileText,
  BookOpen
} from 'lucide-react';
import './DashboardStats.css';

// Pre-defined beautiful Traditional Chinese Literary & Mindfulness Quotes
const MOOD_QUOTES = [
  "有些路很遠，走下去會很累。可是，不走，會後悔。—— 三毛",
  "如果你因錯過太陽而流淚，那麼你也將錯過群星了。—— 泰戈爾",
  "化繁為簡，是設計的極致，也是對生活最溫柔的調頻。—— 簡媜",
  "專注當下，慢即是快。讓我們在紛擾的日常中，尋得片刻的明晰與寧靜。",
  "生活是長長的手帳，我們落下的每一筆待辦，都是對未來的美好期許。",
  "時間極速奔流，唯有此時此刻的專注，能將浮躁洗滌為深沉的寧靜。",
  "草在結它的種子，風在搖它的葉子。我們站著不說話，就十分美好。—— 顧城"
];

function DashboardStats({ tasks }) {
  const [quote, setQuote] = useState('');

  useEffect(() => {
    // Select a quote based on the day of the month
    const idx = new Date().getDate() % MOOD_QUOTES.length;
    setQuote(MOOD_QUOTES[idx]);
  }, []);

  // Stats calculators
  const totalCount = tasks.length;
  const completedCount = tasks.filter(t => t.completed).length;
  const pendingCount = totalCount - completedCount;
  
  // Tasks due today calculator
  const todayStr = new Date().toISOString().split('T')[0];
  const dueTodayCount = tasks.filter(t => t.dueDate === todayStr && !t.completed).length;

  // High priority count
  const highPriorityCount = tasks.filter(t => t.priority === '高' && !t.completed).length;

  // Completion percentage
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="stats-section animate-fade-in">
      {/* Motivational Quote Banner */}
      <div className="quote-banner">
        <div className="quote-banner-left">
          <BookOpen className="quote-icon" size={18} />
          <div className="quote-content">
            <span className="quote-title">每日光陰指引</span>
            <p className="quote-text">「 {quote} 」</p>
          </div>
        </div>
      </div>

      {/* Stats Cards Row */}
      <div className="stats-cards-grid">
        {/* Card 1: Completion rate */}
        <div className="stat-card">
          <div className="stat-card-header">
            <div className="stat-card-icon-wrapper progress-icon">
              <TrendingUp size={16} />
            </div>
            <span className="stat-card-label">手帳總體進度</span>
          </div>
          <div className="stat-card-body">
            <div className="stat-card-value">{percentage}<span className="stat-card-unit">%</span></div>
            <div className="stat-progress-container">
              <div className="stat-progress-bar-track">
                <div 
                  className="stat-progress-bar-fill fill-gradient" 
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
            <span className="stat-card-desc">
              已完成 {completedCount} 項 / 共 {totalCount} 項目
            </span>
          </div>
        </div>

        {/* Card 2: Pending counts */}
        <div className="stat-card">
          <div className="stat-card-header">
            <div className="stat-card-icon-wrapper pending-icon">
              <Clock size={16} />
            </div>
            <span className="stat-card-label">待整理便簽</span>
          </div>
          <div className="stat-card-body">
            <div className="stat-card-value">{pendingCount}</div>
            <div className="stat-breakdown">
              <div className="breakdown-item">
                <span className="dot dot-high"></span>
                <span>重中之重: {highPriorityCount} 筆</span>
              </div>
              <div className="breakdown-item">
                <span className="dot dot-normal"></span>
                <span>進行中: {pendingCount} 筆</span>
              </div>
            </div>
            <span className="stat-card-desc">安頓身心，有條不紊地著手</span>
          </div>
        </div>

        {/* Card 3: Due today */}
        <div className="stat-card">
          <div className="stat-card-header">
            <div className="stat-card-icon-wrapper alert-icon">
              <AlertTriangle size={16} />
            </div>
            <span className="stat-card-label">今日截止事宜</span>
          </div>
          <div className="stat-card-body">
            <div className="stat-card-value due-value">{dueTodayCount}</div>
            <div className="stat-due-status">
              {dueTodayCount > 0 ? (
                <span className="due-status-active">今天有 {dueTodayCount} 件任務截止</span>
              ) : (
                <span className="due-status-clean">今日清爽，暫無急切截止</span>
              )}
            </div>
            <span className="stat-card-desc">韶華易逝，把握當下專注</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardStats;

