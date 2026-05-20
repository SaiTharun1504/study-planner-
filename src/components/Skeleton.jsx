const SkeletonCard = () => (
  <div className="card skeleton" style={{ height: '180px' }} />
);

const SkeletonTaskCard = () => (
  <div className="card skeleton" style={{ height: '220px' }} />
);

const SkeletonText = () => (
  <div className="skeleton" style={{ height: '16px', width: '100%', borderRadius: '8px', marginBottom: '12px' }} />
);

export { SkeletonCard, SkeletonTaskCard, SkeletonText };
