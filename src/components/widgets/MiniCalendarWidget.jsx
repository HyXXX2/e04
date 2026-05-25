import React from 'react';
import { useTasks } from '../../context/TaskContext';
import { Calendar } from 'lucide-react';

export default function MiniCalendarWidget() {
  const { 
    tasks, 
    selectedDateFilter, 
    setSelectedDateFilter 
  } = useTasks();

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth(); // 0-indexed

  // Month Names in Chinese
  const monthNames = [
    '一月', '二月', '三月', '四月', '五月', '六月',
    '七月', '八月', '九月', '十月', '十一月', '十二月'
  ];

  // Weekday Headers
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];

  // Days in current month
  const getDaysInMonth = (y, m) => {
    return new Date(y, m + 1, 0).getDate();
  };

  // Get week day of 1st day of the month (0 = Sunday, 6 = Saturday)
  const getFirstDayOfMonth = (y, m) => {
    return new Date(y, m, 1).getDay();
  };

  const daysCount = getDaysInMonth(year, month);
  const firstDayIndex = getFirstDayOfMonth(year, month);

  // Generate calendar grid array
  const calendarCells = [];
  
  // Padding for previous month days
  for (let i = 0; i < firstDayIndex; i++) {
    calendarCells.push(null);
  }

  // Fill in active month days
  for (let d = 1; d <= daysCount; d++) {
    calendarCells.push(d);
  }

  // Check if a day has tasks due
  const hasTasksOnDay = (day) => {
    if (!day) return false;
    const dateStr = `${year}-${(month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    return tasks.some(t => t.dueDate === dateStr && !t.completed);
  };

  const handleDayClick = (day) => {
    if (!day) return;
    const dateStr = `${year}-${(month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    if (selectedDateFilter === dateStr) {
      setSelectedDateFilter(null); // Clear filter on double tap or toggle
    } else {
      setSelectedDateFilter(dateStr);
    }
  };

  const isToday = (day) => {
    if (!day) return false;
    return now.getDate() === day && now.getMonth() === month && now.getFullYear() === year;
  };

  const isSelected = (day) => {
    if (!day) return false;
    const dateStr = `${year}-${(month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    return selectedDateFilter === dateStr;
  };

  return (
    <div className="bento-card col-span-1 row-span-1" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="widget-header">
        <h3 className="widget-title">
          <Calendar size={18} style={{ color: 'var(--accent)' }} />
          迷你行事曆
        </h3>
        <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)' }}>
          {year} 年 {monthNames[month]}
        </span>
      </div>

      <div className="mini-calendar">
        {/* Days Header */}
        <div className="mini-calendar-days-grid" style={{ marginBottom: '4px' }}>
          {weekdays.map((w, idx) => (
            <div key={idx} className="mini-calendar-day-header">
              {w}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="mini-calendar-days-grid">
          {calendarCells.map((day, idx) => {
            const todayClass = day && isToday(day) ? 'today' : '';
            const activeClass = day && isSelected(day) ? 'active' : '';
            const taskClass = day && hasTasksOnDay(day) ? 'has-tasks' : '';
            
            return (
              <div
                key={idx}
                className={`mini-calendar-day ${todayClass} ${activeClass} ${taskClass}`}
                onClick={() => handleDayClick(day)}
                style={{ visibility: day ? 'visible' : 'hidden' }}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
