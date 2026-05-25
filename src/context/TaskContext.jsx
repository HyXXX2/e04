import React, { createContext, useContext, useState, useEffect } from 'react';

const TaskContext = createContext();

// Default Projects
const defaultProjects = [
  { id: 'proj-work', name: '工作目標', color: '#6366f1', description: '職業發展、日常任務與項目開發' },
  { id: 'proj-personal', name: '個人生活', color: '#a855f7', description: '私人事務、家庭瑣事與個人計畫' },
  { id: 'proj-health', name: '健康運動', color: '#10b981', description: '健身鍛鍊、飲食控制與身體檢測' },
  { id: 'proj-learning', name: '自我學習', color: '#f59e0b', description: '讀書計畫、技能研習與線上課程' }
];

// Default Tasks
const defaultTasks = [
  {
    id: 'task-1',
    title: '設計 Bento UI 控制中心介面',
    description: '使用 React + CSS Grid 繪製精美的卡片式首頁，完成響應式佈局並支援暗黑模式。',
    priority: 'High',
    dueDate: new Date().toISOString().split('T')[0], // Today
    completed: false,
    projectId: 'proj-work',
    subtasks: [
      { id: 'sub-1', title: '規劃卡片網格佈局 (Grid Layout)', completed: true },
      { id: 'sub-2', title: '撰寫毛玻璃與發光 hover 特效', completed: true },
      { id: 'sub-3', title: '實作番茄鐘計時器元件', completed: false }
    ]
  },
  {
    id: 'task-2',
    title: '慢跑 5 公里與核心訓練',
    description: '下班後去公園跑步，維持心肺耐力，並搭配 15 分鐘腹部核心訓練。',
    priority: 'Medium',
    dueDate: new Date().toISOString().split('T')[0], // Today
    completed: false,
    projectId: 'proj-health',
    subtasks: []
  },
  {
    id: 'task-3',
    title: '閱讀《原子習慣》第三章',
    description: '做讀書筆記，記錄如何透過微小習慣的改變，重塑自我系統。',
    priority: 'Low',
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    completed: false,
    projectId: 'proj-learning',
    subtasks: [
      { id: 'sub-4', title: '閱讀並標記重點', completed: false },
      { id: 'sub-5', title: '整理筆記至 Notion', completed: false }
    ]
  },
  {
    id: 'task-4',
    title: '採購本週生活雜貨與牛奶',
    description: '去大潤發採購有機鮮乳、吐司、燕麥片與新鮮水果。',
    priority: 'Low',
    dueDate: new Date(Date.now() - 86400000).toISOString().split('T')[0], // Yesterday
    completed: true,
    projectId: 'proj-personal',
    subtasks: []
  }
];

export const TaskProvider = ({ children }) => {
  // Load tasks & projects from localStorage or default
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('bentotask_tasks');
    return savedTasks ? JSON.parse(savedTasks) : defaultTasks;
  });

  const [projects, setProjects] = useState(() => {
    const savedProjects = localStorage.getItem('bentotask_projects');
    return savedProjects ? JSON.parse(savedProjects) : defaultProjects;
  });

  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('bentotask_theme');
    return savedTheme ? savedTheme : 'dark';
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProjectFilter, setSelectedProjectFilter] = useState('all');
  const [selectedPriorityFilter, setSelectedPriorityFilter] = useState('all');
  const [selectedDateFilter, setSelectedDateFilter] = useState(null); // Clicked date on calendar (YYYY-MM-DD)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Sync tasks and projects to localStorage
  useEffect(() => {
    localStorage.setItem('bentotask_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('bentotask_projects', JSON.stringify(projects));
  }, [projects]);

  // Handle Theme application
  useEffect(() => {
    localStorage.setItem('bentotask_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Task CRUD operations
  const addTask = (taskData) => {
    const newTask = {
      id: `task-${Date.now()}`,
      title: taskData.title || '無標題任務',
      description: taskData.description || '',
      priority: taskData.priority || 'Low',
      dueDate: taskData.dueDate || new Date().toISOString().split('T')[0],
      projectId: taskData.projectId || 'proj-personal',
      completed: false,
      subtasks: taskData.subtasks || []
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const updateTask = (taskId, updatedFields) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === taskId ? { ...task, ...updatedFields } : task))
    );
  };

  const deleteTask = (taskId) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  };

  const toggleTaskCompletion = (taskId) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Project CRUD
  const addProject = (projectData) => {
    const newProject = {
      id: `proj-${Date.now()}`,
      name: projectData.name || '新專案',
      color: projectData.color || '#6366f1',
      description: projectData.description || ''
    };
    setProjects((prev) => [...prev, newProject]);
  };

  const deleteProject = (projectId) => {
    // Delete project
    setProjects((prev) => prev.filter((proj) => proj.id !== projectId));
    // Remove tasks associated or reassign them to Work/Personal
    setTasks((prev) => prev.filter((task) => task.projectId !== projectId));
    if (selectedProjectFilter === projectId) {
      setSelectedProjectFilter('all');
    }
  };

  // Computed Values
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesProject =
      selectedProjectFilter === 'all' || task.projectId === selectedProjectFilter;
      
    const matchesPriority =
      selectedPriorityFilter === 'all' || task.priority === selectedPriorityFilter;
      
    const matchesDate =
      !selectedDateFilter || task.dueDate === selectedDateFilter;

    return matchesSearch && matchesProject && matchesPriority && matchesDate;
  });

  return (
    <TaskContext.Provider
      value={{
        tasks,
        projects,
        theme,
        activeTab,
        searchQuery,
        selectedProjectFilter,
        selectedPriorityFilter,
        selectedDateFilter,
        isModalOpen,
        setIsModalOpen,
        editingTask,
        setEditingTask,
        filteredTasks,
        setTasks,
        toggleTheme,
        setActiveTab,
        setSearchQuery,
        setSelectedProjectFilter,
        setSelectedPriorityFilter,
        setSelectedDateFilter,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskCompletion,
        addProject,
        deleteProject
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};
