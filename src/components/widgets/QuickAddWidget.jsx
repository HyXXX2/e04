import React, { useState } from 'react';
import { useTasks } from '../../context/TaskContext';
import { PlusCircle, Zap } from 'lucide-react';

export default function QuickAddWidget() {
  const { projects, addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [selectedProject, setSelectedProject] = useState(projects[0]?.id || 'proj-personal');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addTask({
      title: title.trim(),
      description: '由快速新增建立',
      priority: 'Low',
      projectId: selectedProject,
      dueDate: new Date().toISOString().split('T')[0],
      subtasks: []
    });

    setTitle('');
  };

  return (
    <div className="bento-card col-span-2 row-span-1" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div className="widget-header" style={{ marginBottom: '8px' }}>
        <h3 className="widget-title">
          <Zap size={18} style={{ color: 'var(--accent)' }} />
          靈感閃現 / 快速新增
        </h3>
      </div>
      
      <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
        在下方輸入任務標題並按下 Enter，即可立刻新增至工作區中！
      </p>

      <form onSubmit={handleSubmit} className="quick-add-form" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        {/* Project Selector Dot/Dropdown */}
        <select
          value={selectedProject}
          onChange={(e) => setSelectedProject(e.target.value)}
          style={{
            background: 'var(--bg-app)',
            border: '1px solid var(--border-color)',
            color: 'var(--text-primary)',
            borderRadius: '8px',
            padding: '10px',
            fontSize: '13px',
            outline: 'none',
            cursor: 'pointer',
            maxWidth: '120px'
          }}
        >
          {projects.map(p => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        {/* Input Text */}
        <input
          type="text"
          placeholder="今天想做點什麼？..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="quick-add-input"
          style={{ margin: 0 }}
        />

        {/* Add Button */}
        <button 
          type="submit" 
          className="btn btn-primary"
          style={{ padding: '10px 14px', borderRadius: '8px' }}
          title="新增任務"
        >
          <PlusCircle size={18} />
        </button>
      </form>
    </div>
  );
}
