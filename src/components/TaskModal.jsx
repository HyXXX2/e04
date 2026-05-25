import React, { useState, useEffect } from 'react';
import { useTasks } from '../context/TaskContext';
import { X, Plus, Trash2 } from 'lucide-react';

export default function TaskModal() {
  const { 
    isModalOpen, 
    setIsModalOpen, 
    editingTask, 
    setEditingTask,
    projects, 
    addTask, 
    updateTask 
  } = useTasks();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [projectId, setProjectId] = useState('');
  const [priority, setPriority] = useState('Low');
  const [dueDate, setDueDate] = useState('');
  
  // Subtasks State
  const [subtasks, setSubtasks] = useState([]);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');

  // Synchronize when editingTask changes or modal opens
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setProjectId(editingTask.projectId);
      setPriority(editingTask.priority);
      setDueDate(editingTask.dueDate);
      setSubtasks(editingTask.subtasks || []);
    } else {
      setTitle('');
      setDescription('');
      setProjectId(projects[0]?.id || 'proj-personal');
      setPriority('Low');
      setDueDate(new Date().toISOString().split('T')[0]);
      setSubtasks([]);
    }
    setNewSubtaskTitle('');
  }, [editingTask, isModalOpen, projects]);

  if (!isModalOpen) return null;

  const handleAddSubtask = (e) => {
    e.preventDefault();
    if (!newSubtaskTitle.trim()) return;
    
    const newSub = {
      id: `sub-${Date.now()}`,
      title: newSubtaskTitle.trim(),
      completed: false
    };
    
    setSubtasks([...subtasks, newSub]);
    setNewSubtaskTitle('');
  };

  const handleToggleSubtask = (subId) => {
    setSubtasks(
      subtasks.map(s => s.id === subId ? { ...s, completed: !s.completed } : s)
    );
  };

  const handleDeleteSubtask = (subId) => {
    setSubtasks(subtasks.filter(s => s.id !== subId));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('請填寫任務標題！');
      return;
    }

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      projectId,
      priority,
      dueDate,
      subtasks
    };

    if (editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      addTask(taskData);
    }

    handleClose();
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <h3 className="modal-title">
            {editingTask ? '編輯任務資訊' : '新增工作任務'}
          </h3>
          <button className="task-action-btn" onClick={handleClose}>
            <X size={18} />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit}>
          {/* Title */}
          <div className="form-group">
            <label className="form-label">任務標題 *</label>
            <input 
              type="text" 
              className="form-input"
              placeholder="輸入要做的事情..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              autoFocus
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">詳細說明</label>
            <textarea 
              className="form-textarea"
              placeholder="輸入備註或待辦細節..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="3"
            />
          </div>

          {/* Project & Priority row */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">所屬專案</label>
              <select 
                className="form-select"
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
              >
                {projects.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">優先級別</label>
              <select 
                className="form-select"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="High">🔴 高優先度</option>
                <option value="Medium">🟡 中優先度</option>
                <option value="Low">🟢 低優先度</option>
              </select>
            </div>
          </div>

          {/* Due date */}
          <div className="form-group">
            <label className="form-label">截止日期</label>
            <input 
              type="date" 
              className="form-input"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          {/* Subtasks Section */}
          <div className="form-group">
            <label className="form-label">子任務檢查清單</label>
            {subtasks.length > 0 && (
              <div className="subtasks-container">
                {subtasks.map((sub) => (
                  <div key={sub.id} className="subtask-item">
                    <div className="subtask-item-left">
                      <input 
                        type="checkbox"
                        checked={sub.completed}
                        onChange={() => handleToggleSubtask(sub.id)}
                        style={{ cursor: 'pointer' }}
                      />
                      <span style={{ 
                        textDecoration: sub.completed ? 'line-through' : 'none',
                        color: sub.completed ? 'var(--text-muted)' : 'var(--text-primary)'
                      }}>
                        {sub.title}
                      </span>
                    </div>
                    <button 
                      type="button"
                      className="task-action-btn delete-btn"
                      onClick={() => handleDeleteSubtask(sub.id)}
                      style={{ padding: '2px', width: '24px', height: '24px' }}
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Subtask Input Row */}
            <div className="subtask-input-row">
              <input 
                type="text"
                className="form-input"
                placeholder="新增子步驟..."
                value={newSubtaskTitle}
                onChange={(e) => setNewSubtaskTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSubtask(e);
                  }
                }}
              />
              <button 
                type="button" 
                className="btn btn-icon"
                onClick={handleAddSubtask}
                title="新增子任務"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="modal-footer">
            <button type="button" className="btn btn-icon" onClick={handleClose} style={{ width: 'auto', padding: '10px 18px' }}>
              取消
            </button>
            <button type="submit" className="btn btn-primary">
              {editingTask ? '更新任務' : '建立任務'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
