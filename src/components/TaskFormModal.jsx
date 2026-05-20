import { useEffect, useState } from 'react';

const initialForm = {
  title: '',
  subject: '',
  description: '',
  date: '',
  priority: 'Medium',
  status: 'Pending',
};

const TaskFormModal = ({ open, onClose, onSave, initialTask }) => {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialTask) {
      setForm(initialTask);
    } else {
      setForm(initialForm);
    }
  }, [initialTask, open]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.title.trim() || !form.subject.trim() || !form.date) {
      setError('Please complete title, subject, and due date.');
      return;
    }
    setError('');
    onSave(form);
    onClose();
  };

  return (
    <>
      {open && (
        <div className="modal-overlay active">
          <div className="modal-card animate-scaleIn">
            <div className="modal-header">
              <h2 className="modal-title">{initialTask ? '✏️ Edit task' : '➕ Add new task'}</h2>
              <button className="modal-close" onClick={onClose}>✕</button>
            </div>

            <form className="task-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="label">Task Title</label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g., Study chapter 6"
                  className="input-field"
                />
              </div>

              <div className="form-group">
                <label className="label">Subject</label>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="e.g., Mathematics"
                  className="input-field"
                />
              </div>

              <div className="form-group">
                <label className="label">Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Add details about what you need to study..."
                  className="textarea"
                />
              </div>

              <div className="form-group">
                <label className="label">Due Date</label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>

              <div className="section-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <div className="form-group">
                  <label className="label">Priority</label>
                  <select name="priority" value={form.priority} onChange={handleChange} className="select">
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="label">Status</label>
                  <select name="status" value={form.status} onChange={handleChange} className="select">
                    <option>Pending</option>
                    <option>Completed</option>
                  </select>
                </div>
              </div>

              {error && (
                <p className="form-error">✕ {error}</p>
              )}
              <div className="form-footer">
                <div />
                <button className="btn btn-primary button-block" type="submit">
                  {initialTask ? 'Save changes' : 'Create task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default TaskFormModal;
