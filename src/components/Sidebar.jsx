import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { 
  LayoutDashboard, 
  Calendar, 
  FolderKanban, 
  BarChart3, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  FolderOpen,
  Boxes
} from 'lucide-react';

export default function Sidebar() {
  const { 
    activeTab, 
    setActiveTab, 
    projects, 
    tasks, 
    selectedProjectFilter,
    setSelectedProjectFilter,
    addProject
  } = useTasks();
  
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showAddProj, setShowAddProj] = useState(false);
  const [newProjName, setNewProjName] = useState('');
  const [newProjColor, setNewProjColor] = useState('#6366f1');

  // Count active tasks for each project
  const getProjectTaskCount = (projectId) => {
    return tasks.filter(t => t.projectId === projectId && !t.completed).length;
  };

  const handleProjectClick = (projectId) => {
    setSelectedProjectFilter(projectId);
    setActiveTab('dashboard'); // Switch to dashboard to see tasks
  };

  const handleCreateProject = (e) => {
    e.preventDefault();
    if (!newProjName.trim()) return;
    addProject({
      name: newProjName,
      color: newProjColor,
      description: '自訂專案分類'
    });
    setNewProjName('');
    setShowAddProj(false);
  };

  const menuItems = [
    { id: 'dashboard', label: '控制中心', icon: LayoutDashboard },
    { id: 'calendar', label: '行事曆視圖', icon: Calendar },
    { id: 'projects', label: '專案管理', icon: FolderKanban },
    { id: 'analytics', label: '數據統計', icon: BarChart3 },
  ];

  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      {/* Sidebar Header Logo */}
      <div className="sidebar-logo">
        <Boxes size={28} className="text-indigo-500" style={{ color: 'var(--accent)' }} />
        {!isCollapsed && <span className="sidebar-logo-text">BentoTask</span>}
      </div>

      {/* Navigation Menu */}
      <ul className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <li 
              key={item.id}
              className={`sidebar-menu-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => {
                setActiveTab(item.id);
                // Reset date filter when navigating to other views
                if (item.id !== 'calendar') {
                  // Keep project filter, but could reset date filter
                }
              }}
              title={item.label}
            >
              <Icon size={20} />
              {!isCollapsed && <span>{item.label}</span>}
            </li>
          );
        })}
      </ul>

      {/* Projects List Section */}
      {!isCollapsed && (
        <div className="sidebar-projects-section">
          <div className="sidebar-section-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>專案分類</span>
            <button 
              onClick={() => setShowAddProj(!showAddProj)}
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <Plus size={14} />
            </button>
          </div>

          {/* Quick Add Project Box Inline */}
          {showAddProj && (
            <form onSubmit={handleCreateProject} style={{ padding: '8px 12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', marginBottom: '12px' }}>
              <input 
                type="text" 
                placeholder="專案名稱..." 
                value={newProjName}
                onChange={(e) => setNewProjName(e.target.value)}
                style={{ 
                  width: '100%', 
                  background: 'var(--bg-app)', 
                  border: '1px solid var(--border-color)', 
                  color: 'var(--text-primary)',
                  fontSize: '12px',
                  padding: '6px',
                  borderRadius: '4px',
                  outline: 'none',
                  marginBottom: '6px'
                }}
                autoFocus
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <input 
                  type="color" 
                  value={newProjColor} 
                  onChange={(e) => setNewProjColor(e.target.value)}
                  style={{ width: '24px', height: '24px', border: 'none', padding: '0', cursor: 'pointer', background: 'none' }}
                />
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ padding: '4px 8px', fontSize: '11px', borderRadius: '4px' }}
                >
                  新增
                </button>
              </div>
            </form>
          )}

          {/* Project List */}
          <div 
            className={`sidebar-project-item ${selectedProjectFilter === 'all' ? 'active' : ''}`}
            onClick={() => handleProjectClick('all')}
            style={{ 
              background: selectedProjectFilter === 'all' ? 'rgba(255,255,255,0.03)' : '',
              fontWeight: selectedProjectFilter === 'all' ? '600' : '400',
              borderLeft: selectedProjectFilter === 'all' ? '2px solid var(--accent)' : 'none',
              borderRadius: '4px',
              paddingLeft: selectedProjectFilter === 'all' ? '10px' : '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FolderOpen size={16} style={{ color: 'var(--text-secondary)' }} />
              <span>全部任務</span>
            </div>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
              {tasks.filter(t => !t.completed).length}
            </span>
          </div>

          {projects.map((proj) => {
            const isSelected = selectedProjectFilter === proj.id;
            return (
              <div 
                key={proj.id}
                className={`sidebar-project-item ${isSelected ? 'active' : ''}`}
                onClick={() => handleProjectClick(proj.id)}
                style={{ 
                  background: isSelected ? 'rgba(255,255,255,0.03)' : '',
                  fontWeight: isSelected ? '600' : '400',
                  borderLeft: isSelected ? `2px solid ${proj.color}` : 'none',
                  borderRadius: '4px',
                  paddingLeft: isSelected ? '10px' : '12px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="project-dot" style={{ backgroundColor: proj.color }}></span>
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '140px' }}>
                    {proj.name}
                  </span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  {getProjectTaskCount(proj.id)}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Collapse Toggle Button at the bottom */}
      <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'center' }}>
        <button 
          className="btn-icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          style={{ border: 'none', background: 'transparent' }}
          title={isCollapsed ? '展開選單' : '收合選單'}
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>
    </div>
  );
}
