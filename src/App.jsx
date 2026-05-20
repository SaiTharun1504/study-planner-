import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Tasks from './pages/Tasks.jsx';
import Profile from './pages/Profile.jsx';
import About from './pages/About.jsx';
import NotFound from './pages/NotFound.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import { useAuth } from './context/AuthContext.jsx';

function App() {
  const location = useLocation();
  const { auth } = useAuth();

  const centeredPages = ['/', '/login', '/register', '/about', '*'];
  const isCenteredPage =
    centeredPages.includes(location.pathname) || location.pathname === '*';

  const showSidebar = auth && !isCenteredPage;

  return (
    <div className="app-shell">
      <Navbar />

      {showSidebar && <Sidebar />}

      <main className={showSidebar ? 'main-content' : 'page-center'}>
        <div
          key={location.pathname}
          className={showSidebar ? 'page-container animate-fadeInUp' : 'page-inner-center animate-fadeInUp'}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tasks"
              element={
                <ProtectedRoute>
                  <Tasks />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;