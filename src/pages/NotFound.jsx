import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="animate-fadeInUp page-center">
      <div className="notfound-card app-container page-inner-center animate-stagger-item">
        <div className="notfound-number">404</div>

        <h1>Page not found</h1>

        <p className="notfound-text">
          Oops! It seems like the page you're looking for doesn't exist. Let's get you back on track.
        </p>

        <div className="notfound-actions">
          <Link className="button button-primary button-large" to="/">Go Home</Link>
          <Link className="button button-ghost button-large" to="/about">Learn More</Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
