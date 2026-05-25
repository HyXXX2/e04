import React from 'react';
import { useTasks } from '../context/TaskContext';
import { Search, Sun, Moon, Plus, Bell } from 'lucide-react';

export default function Navbar() {
  const { 
    searchQuery, 
    setSearchQuery, 
    theme, 
    toggleTheme, 
    setIsModalOpen, 
    setEditingTask 
  } = useTasks();

  // Get current date formatted in traditional Chinese
  const getFormattedDate = () => {
    const days = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const date = now.getDate();
    const day = days[now.getDay()];
    return `${year} 年 ${month} 月 ${date} 日 ${day}`;
  };

  // Get greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 11) return '早上好，今天也是充滿活力的一天！';
    if (hour >= 11 && hour < 14) return '中午好，記得休息一下，吃頓美味的午餐！';
    if (hour >= 14 && hour < 18) return '下午好，來杯咖啡，繼續保持專注！';
    if (hour >= 18 && hour < 22) return '晚上好，整理一下今天的收穫吧！';
    return '夜深了，辛苦了！早點休息，祝你有個好夢。';
  };

  const handleOpenAddModal = () => {
    setEditingTask(null); // Adding new task, not editing
    setIsModalOpen(true);
  };

  return (
    <nav className="navbar">
      {/* Greeting and Date info */}
      <div className="navbar-left">
        <div>
          <div style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: '500' }}>
            {getFormattedDate()}
          </div>
          <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-primary)', marginTop: '2px' }}>
            {getGreeting()}
          </div>
        </div>
      </div>

      {/* Action Controls */}
      <div className="navbar-right">
        {/* Search Input */}
        <div className="navbar-search">
          <Search size={16} style={{ color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            placeholder="搜尋任務、描述或子任務..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Theme Toggle Button */}
        <button 
          className="btn-icon" 
          onClick={toggleTheme}
          title={theme === 'dark' ? '切換為亮色模式' : '切換為深色模式'}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Bell Notify Button (decorative) */}
        <button className="btn-icon" title="通知消息">
          <Bell size={18} />
        </button>

        {/* Quick Add Task Action */}
        <button className="btn btn-primary" onClick={handleOpenAddModal}>
          <Plus size={18} />
          <span>新增任務</span>
        </button>
      </div>
    </nav>
  );
}
