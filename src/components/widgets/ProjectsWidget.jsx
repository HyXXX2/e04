import React from 'react';
import { useTasks } from '../../context/TaskContext';
import { FolderKanban, FolderDot } from 'lucide-react';

export default function ProjectsWidget() {
  const { 
    projects, 
    tasks, 
    selectedProjectFilter, 
    setSelectedProjectFilter 
  } = useTasks();

  const getProjectStats = (projectId) => {
    const projectTasks = tasks.filter(t => t.projectId === projectId);
    const total = projectTasks.length;
    const completed = projectTasks.filter(t => t.completed).length;
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, progress };
  };

  return (
    <div className="bento-card col-span-1 row-span-1" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="widget-header">
        <h3 className="widget-title">
          <FolderKanban size={18} style={{ color: 'var(--accent)' }} />
          專案分類比率
        </h3>
      </div>

      <div className="projects-widget-list">
        {projects.map((proj) => {
          const { total, completed, progress } = getProjectStats(proj.id);
          const isSelected = selectedProjectFilter === proj.id;

          return (
            <div 
              key={proj.id}
              className="project-widget-card"
              onClick={() => setSelectedProjectFilter(isSelected ? 'all' : proj.id)}
              style={{
                borderColor: isSelected ? proj.color : '',
                boxShadow: isSelected ? `0 0 0 1px ${proj.color}` : ''
              }}
            >
              <div className="project-widget-left">
                <FolderDot size={16} style={{ color: proj.color }} />
                <span className="project-widget-title">{proj.name}</span>
              </div>
              <div className="project-widget-progress">
                <span className="project-task-ratio">
                  {completed}/{total} 任務
                </span>
                <div className="project-mini-progress">
                  <div 
                    className="project-mini-progress-fill" 
                    style={{ 
                      width: `${progress}%`, 
                      backgroundColor: proj.color 
                    }}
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
