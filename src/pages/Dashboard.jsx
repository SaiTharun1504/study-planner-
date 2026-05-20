import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTasks } from '../context/TasksContext.jsx';
import { SkeletonCard, SkeletonTaskCard } from '../components/Skeleton.jsx';

const Dashboard = () => {
  const { auth } = useAuth();
  const { tasks } = useTasks();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [tasks.length]);

  const stats = useMemo(() => {
    const completed = tasks.filter((task) => task.completed).length;
    const pending = tasks.filter((task) => !task.completed).length;
    const high = tasks.filter((task) => task.priority === 'High').length;
    return { completed, pending, high, total: tasks.length };
  }, [tasks]);

  const progress = tasks.length ? Math.round((stats.completed / tasks.length) * 100) : 0;

  const recentTasks = tasks.slice(0, 3);

  if (loading) {
    return (
      <section className="page">
        <div className="page-title">
          <div>
            <div className="skeleton" style={{ width: '120px', height: '32px', marginBottom: '12px' }} />
            <div className="skeleton" style={{ width: '280px', height: '40px', marginBottom: '12px' }} />
          </div>
        </div>
        <div className="stats-grid">
          {[1, 2, 3, 4].map((i) => <SkeletonCard key={i} />)}
        </div>
        <SkeletonTaskCard />
      </section>
    );
  }

  return (
    <section className="page animate-fadeInUp">
      <div className="page-inner app-container">
        <div className="page-title animate-stagger-item">
        <div>
          <span className="eyebrow">Welcome back</span>
          <h1>Dashboard</h1>
          <p className="muted" style={{ marginTop: '8px' }}>
            Track your study progress and manage your daily tasks
          </p>
        </div>
      </div>

        <div className="stats-grid">
        <div className="stat-card animate-stagger-item">
          <div className="stat-card-label">Total Tasks</div>
          <div className="stat-card-value" style={{ color: 'var(--primary-light)' }}>
            {stats.total}
          </div>
          <div className="stat-card-change">All your study items</div>
        </div>

        <div className="stat-card animate-stagger-item">
          <div className="stat-card-label">Completed</div>
          <div className="stat-card-value" style={{ color: 'var(--success)' }}>
            {stats.completed}
          </div>
          <div className="stat-card-change">Great progress! 🎉</div>
        </div>

        <div className="stat-card animate-stagger-item">
          <div className="stat-card-label">Pending</div>
          <div className="stat-card-value" style={{ color: 'var(--accent)' }}>
            {stats.pending}
          </div>
          <div className="stat-card-change">Keep going! 💪</div>
        </div>

        <div className="stat-card animate-stagger-item">
          <div className="stat-card-label">High Priority</div>
          <div className="stat-card-value" style={{ color: 'var(--warning)' }}>
            {stats.high}
          </div>
          <div className="stat-card-change">Focus on these</div>
        </div>
      </div>

        <div className="card card-elevated animate-stagger-item" style={{ padding: '32px' }}>
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '8px' }}>Study Progress</h3>
          <p style={{ color: 'var(--text-muted)', margin: 0 }}>
            {progress}% of your tasks are completed
          </p>
        </div>
        <div className="progress-bar large">
          <div
            className="progress-bar-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

        {recentTasks.length > 0 && (
          <div className="animate-stagger-item">
            <h3 style={{ marginBottom: '16px' }}>Recent Tasks</h3>
            <div className="recent-tasks">
              {recentTasks.map((task, idx) => (
                <div key={task.id} className="card animate-fadeInUp" style={{ animationDelay: `${idx * 0.1}s` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '16px' }}>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ margin: '0 0 6px' }}>{task.title}</h4>
                      <p style={{ color: 'var(--accent)', fontSize: '0.88rem', margin: '0 0 8px' }}>{task.subject}</p>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0, lineHeight: 1.6 }}>{task.description}</p>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <span className={`badge badge-${task.priority === 'High' ? 'danger' : task.priority === 'Medium' ? 'warning' : 'primary'}`}>{task.priority}</span>
                      {task.completed && <span className="badge badge-success">Done</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="card animate-stagger-item cta-card">
          <h4 style={{ marginBottom: '8px' }}>🚀 Study Tip</h4>
          <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: 1.7 }}>Break your study sessions into 25-minute intervals with 5-minute breaks. This Pomodoro technique boosts focus and retention!</p>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
