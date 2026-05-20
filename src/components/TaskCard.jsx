const TaskCard = ({ task, onToggle, onEdit, onDelete }) => {
  return (
    <div className={`task-card animate-fadeInUp ${task.completed ? 'completed' : ''}`}>
      <div className="task-header">
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: '0 0 6px', textDecoration: task.completed ? 'line-through' : 'none' }}>{task.title}</h3>
          <p className="task-subject" style={{ margin: 0 }}>{task.subject}</p>
        </div>
        <span className={`priority-badge ${task.priority === 'High' ? 'priority-high' : task.priority === 'Medium' ? 'priority-medium' : 'priority-low'}`}>
          {task.priority}
        </span>
      </div>

      <p className="task-description" style={{ marginTop: '12px' }}>{task.description}</p>

      <div className="task-meta">
        <div className="task-meta-item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
          <span className="date">{task.date}</span>
        </div>

        <div className="task-actions">
          <button className="button button-ghost button-small btn-icon" onClick={() => onToggle(task.id)}>{task.completed ? '↺' : '✓'}</button>
          <button className="button button-secondary button-small" onClick={() => onEdit(task)}>Edit</button>
          <button className="button button-ghost button-small" onClick={() => onDelete(task.id)}>✕</button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
