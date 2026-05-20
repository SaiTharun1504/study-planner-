import { useEffect, useState } from 'react';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

const About = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fetchTrigger, setFetchTrigger] = useState(false);

  useEffect(() => {
    document.title = 'About - StudyFlow';
  }, []);

  useEffect(() => {
    if (!fetchTrigger) return;
    setLoading(true);
    setError('');
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=4')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load resources');
        return res.json();
      })
      .then((data) => setResources(data))
      .catch((err) => setError(err.message || 'Unknown error'))
      .finally(() => setLoading(false));
  }, [fetchTrigger]);

  return (
    <div className="animate-fadeInUp page-center">
      <div className="page-inner app-container page-inner-center">
        <div className="page-intro animate-stagger-item">
          <span className="eyebrow">About this project</span>
          <h1>StudyFlow - Modern Study Planner</h1>
          <p className="body-copy">
            A beautifully designed, polished study planning application built with modern web standards.
          </p>
        </div>

        <div className="card card-elevated animate-stagger-item" style={{ marginBottom: '32px' }}>
          <h2 style={{ marginTop: 0, marginBottom: '20px' }}>Key Features</h2>
          <div className="feature-grid">
            {[
              { icon: '✨', title: 'Smooth Transitions', desc: 'Clean CSS-powered animations for polished interactions' },
              { icon: '🎯', title: 'Task Management', desc: 'Create, edit and organize your study tasks easily' },
              { icon: '📈', title: 'Progress Tracking', desc: 'Clear stats and progress bars for study momentum' },
              { icon: '🔐', title: 'Authentication', desc: 'Login/register system with local storage support' },
              { icon: '💾', title: 'Local Storage', desc: 'All your study data is saved securely in the browser' },
              { icon: '📱', title: 'Responsive Design', desc: 'Looks great on desktop, tablet, and mobile devices' },
            ].map((item, idx) => (
              <div key={item.title} className="feature-card animate-fadeInUp" style={{ animationDelay: `${idx * 0.08}s` }}>
                <div className="feature-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="resource-grid animate-stagger-item">
          <div className="resource-card animate-fadeInUp">
            <h3>Built With</h3>
            <ul>
              <li>React 18</li>
              <li>Vite</li>
              <li>React Router</li>
              <li>Context API</li>
              <li>UUID</li>
            </ul>
          </div>

          <div className="resource-card animate-fadeInUp">
            <h3>React Concepts Used</h3>
            <ul>
              <li>Functional Components</li>
              <li>useState & useEffect</li>
              <li>useContext</li>
              <li>useMemo</li>
              <li>Protected Routes</li>
              <li>Local Storage</li>
            </ul>
          </div>
        </div>

        <div className="card animate-fadeInUp cta-card">
          <h3 style={{ marginTop: 0, marginBottom: '12px' }}>Perfect for College Projects</h3>
          <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: 1.8 }}>
            This project shows modern UI structure, clean layout, responsive design and useful student-focused features.
          </p>
        </div>

        <div className="card animate-stagger-item" style={{ marginTop: 28 }}>
          <h3 style={{ marginTop: 0, marginBottom: 12 }}>Demo: Fetch Study Resources</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: 0 }}>This small demo uses <strong>fetch()</strong> inside <strong>useEffect</strong> to load sample resources.</p>

          <div className="resource-demo">
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <button className="button button-primary" onClick={() => setFetchTrigger(true)} disabled={loading}>
                {loading ? 'Loading...' : 'Load Resources'}
              </button>
              {fetchTrigger && !loading && (
                <button className="button button-ghost" onClick={() => { setFetchTrigger(false); setResources([]); setError(''); }}>
                  Clear
                </button>
              )}
            </div>

            <div style={{ marginTop: 18 }}>
              {loading && <LoadingSpinner />}
              {error && (
                <div className="card resource-error">
                  <p style={{ color: 'var(--danger)', margin: 0 }}>Error: {error}</p>
                  <div style={{ marginTop: 8 }}>
                    <button className="button button-secondary" onClick={() => setFetchTrigger(true)}>Retry</button>
                  </div>
                </div>
              )}

              {resources.length > 0 && (
                <div className="resource-demo">
                  {resources.map((r) => (
                    <div key={r.id} className="card resource-item">
                      <h4 style={{ margin: '0 0 6px' }}>{r.title}</h4>
                      <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95rem' }}>{r.body}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
