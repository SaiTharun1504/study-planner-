const Toast = ({ message, type, visible }) => {
  return (
    <>
      {visible && (
        <div
          className={`toast ${type} animate-slideInRight`}
        >
          {message}
        </div>
      )}
    </>
  );
};

export default Toast;
