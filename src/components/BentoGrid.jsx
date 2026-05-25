import React from 'react';
import ProfileWidget from './widgets/ProfileWidget';
import TaskListWidget from './widgets/TaskListWidget';
import StatsWidget from './widgets/StatsWidget';
import FocusTimerWidget from './widgets/FocusTimerWidget';
import ProjectsWidget from './widgets/ProjectsWidget';
import MiniCalendarWidget from './widgets/MiniCalendarWidget';
import QuickAddWidget from './widgets/QuickAddWidget';

export default function BentoGrid() {
  return (
    <div className="bento-grid">
      {/* Row 1 */}
      <ProfileWidget />
      <QuickAddWidget />

      {/* Row 2 & 3 */}
      <TaskListWidget />
      <MiniCalendarWidget />
      <FocusTimerWidget />
      
      {/* Row 3 Items alongside TaskListWidget (which spans 2 rows) */}
      <ProjectsWidget />
      <StatsWidget />
    </div>
  );
}
