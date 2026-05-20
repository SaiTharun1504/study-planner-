import { useMemo } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTasks } from '../context/TasksContext.jsx';

const Profile = () => {
  const { auth, users } = useAuth();
  const account = users.find((user) => user.email === auth.email) || {};
  const { tasks } = useTasks();

  const completed = useMemo(() => tasks.filter((task) => task.completed).length, [tasks]);
  const pending = tasks.length - completed;

  return (
    <section className="page animate-fadeInUp">
      <div className="page-inner app-container">
        <div className="page-title animate-stagger-item">
          <span className="eyebrow">User profile</span>
          <h1 style={{ margin: '0 0 8px' }}>Profile</h1>
          <p className="muted" style={{ margin: 0 }}>View and manage your account information</p>
        </div>

        <div className="profile-grid animate-stagger-item">
        <div className="profile-card card card-elevated animate-fadeInUp">
          <div>
            <div className="profile-avatar">
              <span style={{ fontSize: '2rem' }}>👤</span>
            </div>
            <h3>{account.name || 'Student'}</h3>
            <p style={{ color: 'var(--accent)', fontSize: '0.9rem', margin: 0 }}>{auth.email}</p>
          </div>
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '16px', marginTop: '16px' }}>
            <p className="label" style={{ color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.08em', marginBottom: '8px' }}>
              Member Since
            </p>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
              {account.registered || 'Today'}
            </p>
          </div>
        </div>

        <div className="profile-card card card-elevated animate-fadeInUp">
          <h3 style={{ marginTop: 0, marginBottom: '16px' }}>Study Statistics</h3>
          <div className="profile-stat">
            <div>
              <p className="label" style={{ color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.08em', marginBottom: '6px' }}>
                Total Tasks
              </p>
              <p style={{ fontSize: '1.8rem', fontWeight: 800, margin: 0, color: 'var(--primary-light)' }}>
                {tasks.length}
              </p>
            </div>
            <div>
              <p className="label" style={{ color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.08em', marginBottom: '6px' }}>
                Completed
              </p>
              <p style={{ fontSize: '1.8rem', fontWeight: 800, margin: 0, color: 'var(--success)' }}>
                {completed}
              </p>
            </div>
            <div>
              <p className="label" style={{ color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.08em', marginBottom: '6px' }}>
                Pending
              </p>
              <p style={{ fontSize: '1.8rem', fontWeight: 800, margin: 0, color: 'var(--accent)' }}>
                {pending}
              </p>
            </div>
          </div>
        </div>

        <div className="profile-card card animate-fadeInUp" style={{ background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.12), rgba(99, 102, 241, 0.12))' }}>
          <h3 style={{ marginTop: 0, marginBottom: '16px' }}>📚 Study Tips</h3>
          <div className="profile-tips">
            <div>
              <p style={{ color: 'var(--accent)', fontWeight: 600, margin: '0 0 4px' }}>Focus</p>
              <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.9rem', lineHeight: 1.6 }}>
                Use the Pomodoro technique: 25 min focus + 5 min break.
              </p>
            </div>
            <div>
              <p style={{ color: 'var(--accent)', fontWeight: 600, margin: '0 0 4px' }}>Consistency</p>
              <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.9rem', lineHeight: 1.6 }}>
                Study daily, even if just for 30 minutes.
              </p>
            </div>
            <div>
              <p style={{ color: 'var(--accent)', fontWeight: 600, margin: '0 0 4px' }}>Organization</p>
              <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.9rem', lineHeight: 1.6 }}>
                Prioritize high-priority tasks first.
              </p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default Profile;
