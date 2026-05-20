import { useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTasks } from '../context/TasksContext.jsx';
import TaskCard from '../components/TaskCard.jsx';
import TaskFormModal from '../components/TaskFormModal.jsx';
import Toast from '../components/Toast.jsx';

const filterOptions = ['All', 'Completed', 'Pending'];

const Tasks = () => {
  const { auth } = useAuth();
  const { tasks, addTask, updateTask, deleteTask, toggleTask } = useTasks();
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [toast, setToast] = useState({ message: '', type: '', visible: false });

  const notify = (message, type = 'success') => {
    setToast({ message, type, visible: true });
    setTimeout(() => setToast((prev) => ({ ...prev, visible: false })), 2200);
  };

  const handleSave = (task) => {
    if (task.id) {
      updateTask(task);
      notify('✓ Task updated successfully');
    } else {
      addTask(task);
      notify('✓ Task created successfully');
    }
  };

  const handleDelete = (id) => {
    deleteTask(id);
    notify('✓ Task removed', 'success');
  };

  const handleToggle = (id) => {
    toggleTask(id);
    notify('✓ Task status updated');
  };

  const activeTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        if (filter === 'Completed') return task.completed;
        if (filter === 'Pending') return !task.completed;
        return true;
      })
      .filter((task) => task.title.toLowerCase().includes(query.toLowerCase()) || task.subject.toLowerCase().includes(query.toLowerCase()));
  }, [tasks, filter, query]);

  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter((task) => task.completed).length,
    pending: tasks.filter((task) => !task.completed).length,
    high: tasks.filter((task) => task.priority === 'High').length,
  }), [tasks]);

  return (
    <section className="page animate-fadeInUp">
      <div className="page-inner app-container">
        <div className="page-title animate-stagger-item">
        <div>
          <span className="eyebrow">Task Manager</span>
          <h1>My Tasks</h1>
          <p>Manage and track your study tasks</p>
        </div>
        <button
          className="button button-primary"
          onClick={() => { setSelectedTask(null); setModalOpen(true); }}
        >
          ➕ Add Task
        </button>
      </div>

        <div className="task-toolbar animate-stagger-item">
        <div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="🔍 Search by title or subject..."
            className="input-field"
          />
        </div>
        <div className="filter-group">
          {filterOptions.map((item) => (
            <button
              key={item}
              className={`tag ${filter === item ? 'tag-active' : ''}`}
              onClick={() => setFilter(item)}
              style={{ cursor: 'pointer' }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

        <div className="stats-grid animate-stagger-item">
        {[
          { label: 'Total', value: stats.total, color: 'var(--primary-light)' },
          { label: 'Completed', value: stats.completed, color: 'var(--success)' },
          { label: 'Pending', value: stats.pending, color: 'var(--accent)' },
          { label: 'High', value: stats.high, color: 'var(--warning)' },
        ].map((item) => (
          <div key={item.label} className="stats-card animate-fadeInUp">
            <p className="label" style={{ color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: 600 }}>
              {item.label}
            </p>
            <p className="stat-card-value" style={{ color: item.color }}>
              {item.value}
            </p>
          </div>
        ))}
      </div>

        {activeTasks.length > 0 ? (
          <div className="task-list animate-stagger-item">
            {activeTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={handleToggle}
                onEdit={(taskToEdit) => { setSelectedTask(taskToEdit); setModalOpen(true); }}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="task-summary-card card animate-fadeInUp cta-card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📋</div>
            <h3 style={{ marginBottom: '8px' }}>No tasks found</h3>
            <p style={{ color: 'var(--text-muted)', margin: 0, marginBottom: '20px' }}>
              {tasks.length === 0 ? 'Start by creating your first study task.' : 'Try adjusting your filters or search.'}
            </p>
            <button className="button button-secondary" onClick={() => setModalOpen(true)} style={{ cursor: 'pointer' }}>➕ Create Task</button>
          </div>
        )}

      <TaskFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSave={handleSave} initialTask={selectedTask} />
      <Toast message={toast.message} type={toast.type} visible={toast.visible} />
      </div>
    </section>
  );
};

export default Tasks;
