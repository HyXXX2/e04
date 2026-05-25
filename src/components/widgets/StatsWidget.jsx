import React from 'react';
import { useTasks } from '../../context/TaskContext';
import { CheckCircle, Clock, AlertTriangle, ListChecks, BarChart3 } from 'lucide-react';

export default function StatsWidget() {
  const { tasks } = useTasks();

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const highPriorityPending = tasks.filter(t => t.priority === 'High' && !t.completed).length;

  // Calculate subtask stats
  let totalSubtasks = 0;
  let completedSubtasks = 0;
  tasks.forEach(task => {
    if (task.subtasks && task.subtasks.length > 0) {
      totalSubtasks += task.subtasks.length;
      completedSubtasks += task.subtasks.filter(s => s.completed).length;
    }
  });

  return (
    <div className="bento-card col-span-1 row-span-1" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="widget-header">
        <h3 className="widget-title">
          <BarChart3 size={18} style={{ color: 'var(--accent)' }} />
          數據面板
        </h3>
      </div>

      <div className="stats-grid">
        {/* Completed */}
        <div className="stat-item">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <span className="stat-label">已完成</span>
            <CheckCircle size={16} style={{ color: 'var(--priority-low)' }} />
          </div>
          <div className="stat-num">{completed}</div>
        </div>

        {/* Pending */}
        <div className="stat-item">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <span className="stat-label">待辦中</span>
            <Clock size={16} style={{ color: 'var(--accent)' }} />
          </div>
          <div className="stat-num">{pending}</div>
        </div>

        {/* High Priority */}
        <div className="stat-item">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <span className="stat-label">高優先級</span>
            <AlertTriangle size={16} style={{ color: 'var(--priority-high)' }} />
          </div>
          <div className="stat-num">{highPriorityPending}</div>
        </div>

        {/* Subtask Stats */}
        <div className="stat-item">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <span className="stat-label">子任務</span>
            <ListChecks size={16} style={{ color: 'var(--priority-medium)' }} />
          </div>
          <div className="stat-num" style={{ fontSize: '18px', fontWeight: '800', marginTop: '12px' }}>
            {completedSubtasks}/{totalSubtasks}
          </div>
        </div>
      </div>
    </div>
  );
}
