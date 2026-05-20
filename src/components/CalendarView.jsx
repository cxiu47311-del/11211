import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Check, Calendar as CalendarIcon, CheckCircle, Circle, ArrowRight } from 'lucide-react';
import './CalendarView.css';

// Poetic Traditional Chinese month & seasonal descriptions for the ultimate literary feel
const MONTH_NAMES_ZH = [
  { name: '一月', alias: '孟春 ‧ 寒蟬始鳴' },
  { name: '二月', alias: '仲春 ‧ 東風解凍' },
  { name: '三月', alias: '季春 ‧ 桃始華' },
  { name: '四月', alias: '孟夏', alias: '孟夏 ‧ 螻蟈鳴' },
  { name: '五月', alias: '仲夏 ‧ 蚯蚓出' },
  { name: '六月', alias: '季夏 ‧ 半夏生' },
  { name: '七月', alias: '孟秋 ‧ 溫風至' },
  { name: '八月', alias: '仲秋 ‧ 寒蟬鳴' },
  { name: '九月', alias: '季秋 ‧ 雷始收' },
  { name: '十月', alias: '孟冬 ‧ 蟄蟲咸俯' },
  { name: '十一月', alias: '仲冬 ‧ 水始冰' },
  { name: '十二月', alias: '季冬 ‧ 雉始鴝' }
];

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六'];

function CalendarView({
  tasks,
  categories,
  onAddTaskOnDate,
  onEditTaskClick,
  onToggleComplete
}) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedMobileDate, setSelectedMobileDate] = useState(() => {
    return new Date().toISOString().split('T')[0];
  });

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Helper to format date object to YYYY-MM-DD
  const formatDateString = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  // Navigations
  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedMobileDate(formatDateString(today));
  };

  // Generate calendar days grid
  const getCalendarDays = () => {
    const days = [];
    const firstDayOfMonth = new Date(year, month, 1);
    const startDayOfWeek = firstDayOfMonth.getDay(); // 0 for Sunday
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevDaysInMonth = new Date(year, month, 0).getDate();

    // 1. Padding from previous month
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      const d = new Date(year, month - 1, prevDaysInMonth - i);
      days.push({
        date: d,
        dateStr: formatDateString(d),
        isCurrentMonth: false,
        dayNum: prevDaysInMonth - i
      });
    }

    // 2. Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const d = new Date(year, month, i);
      days.push({
        date: d,
        dateStr: formatDateString(d),
        isCurrentMonth: true,
        dayNum: i
      });
    }

    // 3. Padding from next month to make grid a perfect multiple of 7
    const totalCells = days.length;
    const nextPaddingCount = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
    for (let i = 1; i <= nextPaddingCount; i++) {
      const d = new Date(year, month + 1, i);
      days.push({
        date: d,
        dateStr: formatDateString(d),
        isCurrentMonth: false,
        dayNum: i
      });
    }

    // Pad to 42 cells (6 rows) if we want a fixed uniform height grid
    while (days.length < 42) {
      const nextDayNum = days.length - totalCells + 1;
      const d = new Date(year, month + 1, nextDayNum);
      days.push({
        date: d,
        dateStr: formatDateString(d),
        isCurrentMonth: false,
        dayNum: nextDayNum
      });
    }

    return days;
  };

  const calendarDays = getCalendarDays();
  const todayStr = formatDateString(new Date());

  // Get matching category color
  const getCategoryColor = (catId) => {
    const cat = categories.find(c => c.id === catId);
    return cat ? cat.color : 'var(--primary)';
  };

  // Get tasks list matching date
  const getTasksForDate = (dateStr) => {
    return tasks.filter(t => t.dueDate === dateStr);
  };

  // Get dynamic Traditional Chinese year notation
  const toChineseYear = (num) => {
    const mapping = { '0': '〇', '1': '一', '2': '二', '3': '三', '4': '四', '5': '五', '6': '六', '7': '七', '8': '八', '9': '九' };
    return String(num).split('').map(char => mapping[char] || char).join('');
  };

  const monthZh = MONTH_NAMES_ZH[month];
  const activeDayTasks = getTasksForDate(selectedMobileDate);

  return (
    <div className="calendar-view-container animate-fade-in">
      {/* Calendar Header Control Bar */}
      <div className="calendar-navbar">
        <div className="calendar-nav-left">
          <CalendarIcon size={20} className="nav-cal-icon" />
          <h3 className="calendar-month-title">
            <span className="serif-year">{toChineseYear(year)}年</span>
            <span className="serif-month">{monthZh.name}</span>
            <span className="month-alias">{monthZh.alias || '仲夏 ‧ 蚯蚓出'}</span>
          </h3>
        </div>
        
        <div className="calendar-nav-actions">
          <button className="cal-btn today-btn" onClick={handleToday}>
            今日
          </button>
          <div className="cal-arrow-group">
            <button className="cal-arrow-btn" onClick={handlePrevMonth} title="上個月">
              <ChevronLeft size={16} />
            </button>
            <button className="cal-arrow-btn" onClick={handleNextMonth} title="下個月">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Weekday Header Columns */}
      <div className="calendar-weekdays-grid">
        {WEEKDAYS.map((day, idx) => (
          <div 
            key={day} 
            className={`weekday-label ${idx === 0 || idx === 6 ? 'weekend' : ''}`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Monthly Days Grid */}
      <div className="calendar-days-grid dotted-paper">
        {calendarDays.map((cell) => {
          const dayTasks = getTasksForDate(cell.dateStr);
          const isToday = cell.dateStr === todayStr;
          const isSelectedMobile = cell.dateStr === selectedMobileDate;
          
          return (
            <div 
              key={cell.dateStr}
              className={`calendar-cell-box ${cell.isCurrentMonth ? 'current-month' : 'other-month'} ${isToday ? 'is-today' : ''} ${isSelectedMobile ? 'is-selected-mobile' : ''}`}
              onClick={() => {
                setSelectedMobileDate(cell.dateStr);
              }}
            >
              {/* Day Number Label */}
              <div className="cell-header">
                <span className={`cell-day-num ${isToday ? 'today-badge-num' : ''}`}>
                  {cell.dayNum}
                </span>
                
                {/* Desktop Quick Add Task Link */}
                <button 
                  className="cell-quick-add"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddTaskOnDate(cell.dateStr);
                  }}
                  title="在此日期書寫新便簽"
                >
                  <Plus size={10} />
                </button>
              </div>

              {/* Tasks List inside cell (Desktop only) */}
              <div className="cell-tasks-list">
                {dayTasks.slice(0, 3).map((task) => {
                  const colorVal = getCategoryColor(task.category);
                  return (
                    <div 
                      key={task.id} 
                      className={`cell-task-tag ${task.completed ? 'completed' : ''}`}
                      style={{ borderLeftColor: colorVal }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditTaskClick(task);
                      }}
                    >
                      {/* Checkbox */}
                      <button 
                        className={`cell-task-check ${task.completed ? 'checked' : ''}`}
                        style={{ '--check-color': colorVal }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleComplete(task.id);
                        }}
                      >
                        {task.completed && <Check size={8} />}
                      </button>
                      <span className="cell-task-title">{task.title}</span>
                    </div>
                  );
                })}
                {dayTasks.length > 3 && (
                  <div className="cell-more-tasks-indicator">
                    還有 {dayTasks.length - 3} 個便簽...
                  </div>
                )}
              </div>

              {/* Compact Dots for Mobile / Tablet Viewports */}
              <div className="cell-mobile-dots">
                {dayTasks.map((task) => (
                  <span 
                    key={task.id} 
                    className={`mobile-dot ${task.completed ? 'completed-dot' : ''}`}
                    style={{ backgroundColor: getCategoryColor(task.category) }}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Day's Tasks Panel (Extremely helpful UX for mobile users) */}
      <div className="mobile-daily-panel literary-card">
        <div className="panel-header">
          <div className="panel-header-left">
            <span className="panel-date-tag">
              {selectedMobileDate.replace(/-/g, ' ‧ ')}
            </span>
            <h4 className="panel-title">日誌便簽</h4>
          </div>
          <button 
            className="panel-add-btn" 
            onClick={() => onAddTaskOnDate(selectedMobileDate)}
          >
            <Plus size={14} />
            <span>寫新便簽</span>
          </button>
        </div>

        {activeDayTasks.length > 0 ? (
          <div className="panel-tasks-list">
            {activeDayTasks.map((task) => {
              const colorVal = getCategoryColor(task.category);
              return (
                <div 
                  key={task.id} 
                  className={`panel-task-row ${task.completed ? 'completed' : ''}`}
                  onClick={() => onEditTaskClick(task)}
                >
                  <div className="row-left">
                    <button 
                      className={`row-checkbox ${task.completed ? 'checked' : ''}`}
                      style={{ borderColor: colorVal, backgroundColor: task.completed ? colorVal : 'transparent' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleComplete(task.id);
                      }}
                    >
                      {task.completed && <Check size={10} style={{ color: '#fff' }} />}
                    </button>
                    <div className="row-info">
                      <span className="row-task-title">{task.title}</span>
                      {task.description && (
                        <p className="row-task-desc">{task.description}</p>
                      )}
                    </div>
                  </div>
                  <div className="row-right">
                    <span 
                      className="row-cat-badge"
                      style={{ 
                        color: colorVal, 
                        border: `1px solid ${colorVal}30`,
                        backgroundColor: `${colorVal}08`
                      }}
                    >
                      {task.category}
                    </span>
                    <ArrowRight size={14} className="row-arrow" />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="panel-empty-state">
            <p>這一天，日子如溪水般純淨留白，尚無待辦便簽。</p>
            <button 
              className="panel-empty-add-btn" 
              onClick={() => onAddTaskOnDate(selectedMobileDate)}
            >
              填補生活留白
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default CalendarView;
