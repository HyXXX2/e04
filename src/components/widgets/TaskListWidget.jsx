import React from 'react';
import { useTasks } from '../../context/TaskContext';
import { Check, Edit2, Trash2, Calendar, CheckSquare, Layers } from 'lucide-react';

export default function TaskListWidget() {
  const { 
    filteredTasks, 
    projects, 
    toggleTaskCompletion, 
    deleteTask, 
    setIsModalOpen, 
    setEditingTask 
  } = useTasks();

  const getProjectInfo = (projectId) => {
    return projects.find(p => p.id === projectId) || { name: '無分類', color: '#6b7280' };
  };

  const handleEditClick = (task, e) => {
    e.stopPropagation(); // Avoid triggering completion toggle
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (taskId, e) => {
    e.stopPropagation(); // Avoid triggering completion toggle
    if (confirm('確定要刪除此任務嗎？')) {
      deleteTask(taskId);
    }
  };

  const handleToggleClick = (taskId, e) => {
    e.stopPropagation();
    toggleTaskCompletion(taskId);
  };

  const getSubtaskRatioText = (task) => {
    if (!task.subtasks || task.subtasks.length === 0) return null;
    const completed = task.subtasks.filter(s => s.completed).length;
    return `${completed}/${task.subtasks.length}`;
  };

  return (
    <div className="bento-card col-span-2 row-span-2" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="widget-header">
        <h3 className="widget-title">
          <CheckSquare size={18} style={{ color: 'var(--accent)' }} />
          任務清單 ({filteredTasks.length})
        </h3>
      </div>

      <div className="task-list-container">
        {filteredTasks.length === 0 ? (
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            height: '100%', 
            minHeight: '200px',
            color: 'var(--text-secondary)',
            fontSize: '14px',
            gap: '8px'
          }}>
            <Layers size={32} style={{ opacity: 0.3 }} />
            <span>沒有找到任何任務</span>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>點擊右上角「新增任務」來規劃！</span>
          </div>
        ) : (
          filteredTasks.map((task) => {
            const project = getProjectInfo(task.projectId);
            const subtaskText = getSubtaskRatioText(task);
            
            return (
              <div 
                key={task.id}
                className={`task-item ${task.completed ? 'completed' : ''}`}
                onClick={(e) => handleToggleClick(task.id, e)}
              >
                <div className="task-item-left">
                  <div 
                    className={`checkbox-custom ${task.completed ? 'checked' : ''}`}
                    onClick={(e) => handleToggleClick(task.id, e)}
                  >
                    {task.completed && <Check size={12} strokeWidth={3} />}
                  </div>
                  
                  <div>
                    <div className="task-title-text">{task.title}</div>
                    <div className="task-item-meta">
                      {/* Priority Badge */}
                      <span className={`badge badge-priority-${task.priority.toLowerCase()}`}>
                        {task.priority === 'High' ? '高' : task.priority === 'Medium' ? '中' : '低'}
                      </span>
                      
                      {/* Project Badge */}
                      <span className="badge badge-project">
                        <span className="project-dot" style={{ backgroundColor: project.color, marginRight: '4px' }}></span>
                        {project.name}
                      </span>

                      {/* Due Date */}
                      {task.dueDate && (
                        <span className="badge" style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '2px', padding: 0 }}>
                          <Calendar size={10} />
                          {task.dueDate}
                        </span>
                      )}

                      {/* Subtask progress count */}
                      {subtaskText && (
                        <span className="badge" style={{ color: 'var(--accent)', fontWeight: '600', backgroundColor: 'var(--accent-glow)' }}>
                          子任務 {subtaskText}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="task-item-right">
                  <button 
                    className="task-action-btn"
                    onClick={(e) => handleEditClick(task, e)}
                    title="編輯任務"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button 
                    className="task-action-btn delete-btn"
                    onClick={(e) => handleDeleteClick(task.id, e)}
                    title="刪除任務"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
