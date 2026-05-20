import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="animate-fadeInUp page-center">
      <div className="page-inner app-container page-inner-center">
        <div className="page-intro animate-stagger-item">
          <span className="eyebrow">🚀 Welcome to StudyFlow</span>
          <h1 className="hero-title">
            Master Your Studies with Smart Planning
          </h1>
          <p className="body-copy">
            Organize your study sessions, track your progress, and achieve your academic goals with a beautiful, animated dashboard designed for modern learners.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary button-large" to="/register">
              Get Started Free
            </Link>
            <Link className="button button-ghost button-large" to="/about">
              Learn More
            </Link>
          </div>
        </div>

        <div className="feature-grid animate-stagger-item">
          {[
            {
              icon: '✅',
              title: 'Create & Manage Tasks',
              description: 'Add study tasks with deadlines, priorities, and detailed descriptions.',
            },
            {
              icon: '📊',
              title: 'Track Progress',
              description: 'Visualize your study progress with animated statistics and insights.',
            },
            {
              icon: '🎨',
              title: 'Beautiful UI',
              description: 'Modern, smooth animations and glassmorphic design for premium feel.',
            },
            {
              icon: '💾',
              title: 'Auto-Save',
              description: 'Your data is automatically saved locally. Never lose your tasks.',
            },
            {
              icon: '🔐',
              title: 'Secure Login',
              description: 'Create personal accounts to keep your study plan private.',
            },
            {
              icon: '📱',
              title: 'Fully Responsive',
              description: 'Works perfectly on desktop, tablet, and mobile devices.',
            },
          ].map((feature, idx) => (
            <div
              key={feature.title}
              className="feature-card card animate-fadeInUp"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="card card-elevated cta-card animate-stagger-item">
          <h2>Ready to Transform Your Study Habits?</h2>
          <p>
            Join thousands of students using StudyFlow to stay organized and focused.
          </p>
          <div>
            <Link className="button button-primary button-large" to="/register">
              Start Learning Today
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
