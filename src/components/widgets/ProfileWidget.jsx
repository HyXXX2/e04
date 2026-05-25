import React from 'react';
import { useTasks } from '../../context/TaskContext';
import { Award, Zap } from 'lucide-react';

export default function ProfileWidget() {
  const { tasks } = useTasks();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const getEncouragement = () => {
    if (totalTasks === 0) return '規劃今天的事項，開啟高效的一天！';
    if (progress === 100) return '太優秀了！今日所有目標皆已達成！🎉';
    if (progress >= 75) return '進度驚人！剩下的任務也一鼓作氣解決吧！💪';
    if (progress >= 40) return '非常好！已經完成將近一半了，加油！🚀';
    if (progress > 0) return '萬事起頭難，持之以恆就是勝利的關鍵！⭐';
    return '今日還有待辦事項尚未開始，動手做第一個吧！🎯';
  };

  return (
    <div className="bento-card profile-widget col-span-2 row-span-1">
      <div className="profile-info">
        <div className="profile-avatar">S</div>
        <div className="profile-text">
          <h2>哈囉，Sarah！</h2>
          <p>{getEncouragement()}</p>
        </div>
      </div>

      <div style={{ marginTop: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', fontWeight: '600' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-secondary)' }}>
            <Zap size={14} style={{ color: 'var(--priority-medium)' }} />
            今日任務完成度
          </span>
          <span style={{ color: 'var(--accent)' }}>{progress}%</span>
        </div>
        <div className="profile-progress-bar">
          <div className="profile-progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <div style={{ display: 'flex', gap: '16px', marginTop: '12px', fontSize: '12px', color: 'var(--text-muted)' }}>
          <span>總任務: <b>{totalTasks}</b></span>
          <span>已完成: <b>{completedTasks}</b></span>
          <span>待辦中: <b>{totalTasks - completedTasks}</b></span>
        </div>
      </div>
    </div>
  );
}
