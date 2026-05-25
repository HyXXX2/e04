import React, { useState } from 'react';
import { TaskProvider, useTasks } from './context/TaskContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import BentoGrid from './components/BentoGrid';
import TaskModal from './components/TaskModal';
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  FolderPlus, 
  Trash2, 
  CheckCircle2, 
  FileText,
  AlertCircle,
  Calendar,
  Flame,
  Award
} from 'lucide-react';
import './App.css';

// ==========================================
// 1. Full Calendar View Component
// ==========================================
function CalendarView() {
  const { tasks, projects, setIsModalOpen, setEditingTask } = useTasks();
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    '一月', '二月', '三月', '四月', '五月', '六月',
    '七月', '八月', '九月', '十月', '十一月', '十二月'
  ];

  const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

  const getDaysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
  const getFirstDayOfMonth = (y, m) => new Date(y, m, 1).getDay();

  const daysCount = getDaysInMonth(year, month);
  const firstDayIndex = getFirstDayOfMonth(year, month);

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  // Get project info helper
  const getProjectColor = (projectId) => {
    return projects.find(p => p.id === projectId)?.color || '#6b7280';
  };

  // Generate calendar grid
  const cells = [];
  // Prev month padding
  for (let i = 0; i < firstDayIndex; i++) {
    cells.push(null);
  }
  // Current month days
  for (let d = 1; d <= daysCount; d++) {
    cells.push(d);
  }

  // Handle cell click to add task on that date
  const handleCellClick = (day) => {
    if (!day) return;
    const dateStr = `${year}-${(month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    setEditingTask({
      title: '',
      description: '',
      projectId: projects[0]?.id || 'proj-personal',
      priority: 'Low',
      dueDate: dateStr,
      subtasks: []
    });
    setIsModalOpen(true);
  };

  const handleTaskClick = (task, e) => {
    e.stopPropagation();
    setEditingTask(task);
    setIsModalOpen(true);
  };

  return (
    <div className="calendar-view-container">
      <div className="calendar-header">
        <h2 className="calendar-month-year">
          {year} 年 {monthNames[month]}
        </h2>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn-icon" onClick={prevMonth} title="上個月">
            <ChevronLeft size={18} />
          </button>
          <button className="btn-icon" onClick={() => setCurrentDate(new Date())} title="回到今天" style={{ width: 'auto', padding: '0 12px', fontSize: '13px' }}>
            今天
          </button>
          <button className="btn-icon" onClick={nextMonth} title="下個月">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="calendar-grid">
        {/* Weekday headers */}
        {weekdays.map((dayName, idx) => (
          <div 
            key={idx} 
            style={{ 
              textAlign: 'center', 
              padding: '12px 0', 
              fontWeight: '600', 
              fontSize: '14px', 
              color: 'var(--text-secondary)',
              borderBottom: '1px solid var(--border-color)',
              borderRight: '1px solid var(--border-color)',
              background: 'rgba(255,255,255,0.01)'
            }}
          >
            {dayName.replace('星期', '')}
          </div>
        ))}

        {/* Days grid */}
        {cells.map((day, idx) => {
          const isToday = day && day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear();
          const dateStr = day ? `${year}-${(month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}` : '';
          const dayTasks = tasks.filter(t => t.dueDate === dateStr);

          return (
            <div 
              key={idx} 
              className={`calendar-grid-cell ${isToday ? 'today' : ''}`}
              onClick={() => handleCellClick(day)}
              style={{ 
                cursor: day ? 'pointer' : 'default',
                background: day ? 'var(--bg-card)' : 'transparent',
                opacity: day ? 1 : 0.2
              }}
            >
              <div className="calendar-cell-header">
                <span className="calendar-date-number">{day}</span>
                {dayTasks.length > 0 && (
                  <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                    {dayTasks.length} 任務
                  </span>
                )}
              </div>

              <div className="calendar-cell-tasks">
                {dayTasks.slice(0, 3).map(t => {
                  const color = getProjectColor(t.projectId);
                  return (
                    <div 
                      key={t.id}
                      className="calendar-task-bar"
                      onClick={(e) => handleTaskClick(t, e)}
                      style={{ 
                        backgroundColor: `${color}15`, 
                        color: color, 
                        borderLeft: `3px solid ${color}`,
                        textDecoration: t.completed ? 'line-through' : 'none',
                        opacity: t.completed ? 0.6 : 1
                      }}
                      title={t.title}
                    >
                      {t.title}
                    </div>
                  );
                })}
                {dayTasks.length > 3 && (
                  <div style={{ fontSize: '9px', color: 'var(--text-muted)', textAlign: 'center' }}>
                    還有 {dayTasks.length - 3} 項...
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// 2. Projects View / Manager Component
// ==========================================
function ProjectsView() {
  const { projects, tasks, addProject, deleteProject } = useTasks();
  const [projName, setProjName] = useState('');
  const [projColor, setProjColor] = useState('#6366f1');
  const [projDesc, setProjDesc] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const getProjectStats = (projectId) => {
    const projTasks = tasks.filter(t => t.projectId === projectId);
    const total = projTasks.length;
    const completed = projTasks.filter(t => t.completed).length;
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, progress };
  };

  const handleCreateProject = (e) => {
    e.preventDefault();
    if (!projName.trim()) return;
    addProject({
      name: projName,
      color: projColor,
      description: projDesc
    });
    setProjName('');
    setProjDesc('');
    setShowAddForm(false);
  };

  const handleDelete = (projId, name) => {
    if (confirm(`確定要刪除專案「${name}」嗎？這會同時刪除該專案下的所有任務。`)) {
      deleteProject(projId);
    }
  };

  return (
    <div>
      <div className="view-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 className="view-title">專案與分類管理</h2>
          <p className="view-subtitle">建立與維護不同的工作範疇，追蹤各自的項目進度。</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
          <FolderPlus size={18} />
          <span>{showAddForm ? '取消新增' : '新增專案'}</span>
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleCreateProject} className="bento-card" style={{ maxWidth: '500px', marginBottom: '24px', gap: '16px' }}>
          <h3 className="widget-title">建立新專案分類</h3>
          
          <div className="form-group" style={{ width: '100%' }}>
            <label className="form-label">專案名稱</label>
            <input 
              type="text" 
              className="form-input"
              value={projName}
              onChange={(e) => setProjName(e.target.value)}
              placeholder="例如：健身計畫、畢業論文..."
              required
            />
          </div>

          <div className="form-group" style={{ width: '100%' }}>
            <label className="form-label">專案顏色代碼</label>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <input 
                type="color" 
                value={projColor}
                onChange={(e) => setProjColor(e.target.value)}
                style={{ border: 'none', background: 'none', width: '40px', height: '40px', cursor: 'pointer' }}
              />
              <span style={{ fontSize: '14px', fontFamily: 'monospace' }}>{projColor}</span>
            </div>
          </div>

          <div className="form-group" style={{ width: '100%' }}>
            <label className="form-label">簡短描述</label>
            <input 
              type="text" 
              className="form-input"
              value={projDesc}
              onChange={(e) => setProjDesc(e.target.value)}
              placeholder="說明這個專案分類主要涵蓋的事務..."
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
            確認新增專案
          </button>
        </form>
      )}

      <div className="projects-view-grid">
        {projects.map((proj) => {
          const { total, completed, progress } = getProjectStats(proj.id);
          
          return (
            <div key={proj.id} className="project-card">
              <div className="project-card-header">
                <div className="project-card-icon" style={{ backgroundColor: `${proj.color}20`, color: proj.color }}>
                  <FileText size={20} />
                </div>
                {/* Prevent deleting default system projects */}
                {!['proj-work', 'proj-personal'].includes(proj.id) && (
                  <button 
                    className="task-action-btn delete-btn"
                    onClick={() => handleDelete(proj.id, proj.name)}
                    title="刪除專案"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>

              <div className="project-card-body">
                <h4 className="project-card-name">{proj.name}</h4>
                <p className="project-card-desc">{proj.description || '無描述資訊'}</p>
              </div>

              <div className="project-card-footer">
                <div className="project-progress-text">
                  <span>進度</span>
                  <span>{completed} / {total} 任務 ({progress}%)</span>
                </div>
                <div className="project-progress-bar-container">
                  <div 
                    className="project-progress-bar-fill"
                    style={{ width: `${progress}%`, backgroundColor: proj.color }}
                  ></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// 3. Analytics View / CSS Charts Component
// ==========================================
function AnalyticsView() {
  const { tasks, projects } = useTasks();

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  // 1. Projects tasks completion distribution
  const projectBars = projects.map(proj => {
    const projTasks = tasks.filter(t => t.projectId === proj.id);
    const projCompleted = projTasks.filter(t => t.completed).length;
    const rate = projTasks.length > 0 ? Math.round((projCompleted / projTasks.length) * 100) : 0;
    return {
      name: proj.name,
      color: proj.color,
      count: projTasks.length,
      completed: projCompleted,
      rate
    };
  });

  // 2. Priority tasks distribution
  const priorities = ['High', 'Medium', 'Low'];
  const priorityDistribution = priorities.map(pri => {
    const count = tasks.filter(t => t.priority === pri && !t.completed).length;
    return {
      label: pri === 'High' ? '高優先度' : pri === 'Medium' ? '中優先度' : '低優先度',
      color: pri === 'High' ? 'var(--priority-high)' : pri === 'Medium' ? 'var(--priority-medium)' : 'var(--priority-low)',
      count
    };
  });

  return (
    <div>
      <div className="view-header">
        <h2 className="view-title">個人效能數據分析</h2>
        <p className="view-subtitle">回顧專案進度與工作效率，調整每日排程規劃。</p>
      </div>

      {/* Stats Summary Cards */}
      <div className="analytics-summary-cards">
        <div className="bento-card">
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>總任務量</span>
          <div className="stat-num">{total}</div>
        </div>
        <div className="bento-card">
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>已完成數量</span>
          <div className="stat-num" style={{ color: 'var(--priority-low)' }}>{completed}</div>
        </div>
        <div className="bento-card">
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>待完成數量</span>
          <div className="stat-num" style={{ color: 'var(--accent)' }}>{pending}</div>
        </div>
        <div className="bento-card">
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>目標達成率</span>
          <div className="stat-num" style={{ color: 'var(--priority-medium)' }}>{completionRate}%</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Project Task Completion Chart Card */}
        <div className="bento-card analytics-widget">
          <h3 className="widget-title">
            <Award size={18} style={{ color: 'var(--accent)' }} />
            各專案分類任務進度 (%)
          </h3>
          
          <div className="chart-bars-container">
            {projectBars.map((bar, idx) => (
              <div key={idx} className="chart-bar-wrapper">
                <div style={{ height: '100px', display: 'flex', alignItems: 'flex-end', width: '100%', justifyContent: 'center' }}>
                  <div 
                    className="chart-bar"
                    style={{ 
                      height: `${bar.rate}%`, 
                      background: `linear-gradient(180deg, ${bar.color} 0%, rgba(255,255,255,0.05) 100%)`,
                      width: '28px'
                    }}
                    title={`${bar.name}: 完成 ${bar.completed}/${bar.count} 任務 (${bar.rate}%)`}
                  ></div>
                </div>
                <span className="chart-bar-label">{bar.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Priority Pending Task Count Card */}
        <div className="bento-card analytics-widget">
          <h3 className="widget-title">
            <Flame size={18} style={{ color: 'var(--priority-high)' }} />
            待辦任務優先級分佈
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '24px' }}>
            {priorityDistribution.map((pri, idx) => {
              const maxCount = Math.max(...priorityDistribution.map(p => p.count), 1);
              const percentage = Math.round((pri.count / maxCount) * 100);

              return (
                <div key={idx}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px', fontWeight: '500' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: pri.color }}></span>
                      {pri.label}
                    </span>
                    <span>{pri.count} 個待辦</span>
                  </div>
                  <div style={{ height: '8px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '99px', overflow: 'hidden' }}>
                    <div 
                      style={{ 
                        height: '100%', 
                        width: `${percentage}%`, 
                        backgroundColor: pri.color, 
                        borderRadius: '99px',
                        transition: 'width 0.5s ease'
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 4. Main Layout Wrapper
// ==========================================
function MainLayout() {
  const { activeTab } = useTasks();

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <BentoGrid />;
      case 'calendar':
        return <CalendarView />;
      case 'projects':
        return <ProjectsView />;
      case 'analytics':
        return <AnalyticsView />;
      default:
        return <BentoGrid />;
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Workspace Frame */}
      <div className="main-wrapper">
        {/* Navbar */}
        <Navbar />

        {/* Dynamic Inner Page Frame */}
        <main className="content-frame">
          {renderContent()}
        </main>
      </div>

      {/* Global Task Add/Edit Form Overlay */}
      <TaskModal />
    </div>
  );
}

// ==========================================
// 5. Main Root Entry
// ==========================================
function App() {
  return (
    <TaskProvider>
      <MainLayout />
    </TaskProvider>
  );
}

export default App;
