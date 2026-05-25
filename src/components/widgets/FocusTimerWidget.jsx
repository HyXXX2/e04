import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Timer, Flame, Coffee } from 'lucide-react';

export default function FocusTimerWidget() {
  const [mode, setMode] = useState('focus'); // 'focus' or 'break'
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds

  const timerRef = useRef(null);

  const FOCUS_TIME = 25 * 60;
  const BREAK_TIME = 5 * 60;

  // Track mode change
  useEffect(() => {
    setTimeLeft(mode === 'focus' ? FOCUS_TIME : BREAK_TIME);
    setIsRunning(false);
  }, [mode]);

  // Countdown logic
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsRunning(false);
            // Play notification sound or show message
            alert(mode === 'focus' ? '專注時間到囉！休息一下吧！☕' : '休息時間結束！準備好繼續專注了嗎？🔥');
            setMode(mode === 'focus' ? 'break' : 'focus');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isRunning, mode]);

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(mode === 'focus' ? FOCUS_TIME : BREAK_TIME);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Circular progress calculations
  const totalSeconds = mode === 'focus' ? FOCUS_TIME : BREAK_TIME;
  const progressPercentage = (timeLeft / totalSeconds);
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercentage * circumference);

  return (
    <div className="bento-card col-span-1 row-span-1" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="widget-header">
        <h3 className="widget-title">
          <Timer size={18} style={{ color: 'var(--accent)' }} />
          番茄鐘
        </h3>
        <span className="timer-mode-pill" style={{ margin: 0, backgroundColor: mode === 'focus' ? 'var(--priority-high-bg)' : 'var(--priority-low-bg)', color: mode === 'focus' ? 'var(--priority-high)' : 'var(--priority-low)' }}>
          {mode === 'focus' ? '專注中' : '休息中'}
        </span>
      </div>

      <div className="focus-timer-container">
        {/* Timer SVG Circle */}
        <div className="timer-ring">
          <svg className="timer-circle-svg">
            {/* Background track */}
            <circle
              className="timer-circle-bg"
              cx="70"
              cy="70"
              r={radius}
            />
            {/* Active progress */}
            <circle
              className="timer-circle-progress"
              cx="70"
              cy="70"
              r={radius}
              stroke={mode === 'focus' ? 'var(--priority-high)' : 'var(--priority-low)'}
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>
          <div className="timer-display">
            {formatTime(timeLeft)}
          </div>
        </div>

        {/* Action Controls */}
        <div className="timer-controls">
          <button 
            className="btn-icon" 
            onClick={handleStartPause} 
            title={isRunning ? '暫停' : '開始'}
            style={{ borderColor: isRunning ? 'var(--priority-medium)' : 'var(--priority-low)' }}
          >
            {isRunning ? <Pause size={16} /> : <Play size={16} />}
          </button>
          
          <button 
            className="btn-icon" 
            onClick={handleReset} 
            title="重設"
          >
            <RotateCcw size={16} />
          </button>

          <button 
            className="btn-icon"
            onClick={() => setMode(mode === 'focus' ? 'break' : 'focus')}
            title={mode === 'focus' ? '切換成休息模式' : '切換成專注模式'}
          >
            {mode === 'focus' ? <Coffee size={16} /> : <Flame size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
}
