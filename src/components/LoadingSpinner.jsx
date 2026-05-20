const LoadingSpinner = () => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 120px)',
        gap: '24px',
        textAlign: 'center',
      }}
      className="animate-fadeInUp"
    >
      <div className="animate-bounce">
        <div
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            border: '4px solid rgba(99, 102, 241, 0.2)',
            borderTopColor: 'var(--primary)',
            margin: '0 auto',
            animation: 'spin 0.8s linear infinite',
          }}
        />
      </div>

      <div className="animate-fadeInUp">
        <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.95rem', fontWeight: 500 }}>
          Loading your dashboard...
        </p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
