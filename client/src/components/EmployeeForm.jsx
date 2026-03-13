import { useState } from 'react';

const DEPARTMENTS = ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Design', 'Legal'];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const empty = { name: '', email: '', department: '', role: '', hire_date: '' };

export default function EmployeeForm({ initial, onSave, onCancel }) {
  const [values, setValues] = useState(initial || empty);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [saving, setSaving] = useState(false);

  function validate() {
    const e = {};
    if (!values.name.trim()) e.name = 'Name is required.';
    if (!values.email.trim()) e.email = 'Email is required.';
    else if (!EMAIL_RE.test(values.email.trim())) e.email = 'Enter a valid email address.';
    if (!values.department) e.department = 'Department is required.';
    if (!values.role.trim()) e.role = 'Role is required.';
    if (!values.hire_date) e.hire_date = 'Hire date is required.';
    return e;
  }

  function handleChange(e) {
    setValues(v => ({ ...v, [e.target.name]: e.target.value }));
    setErrors(er => ({ ...er, [e.target.name]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSaving(true);
    setServerError('');
    try {
      await onSave(values);
    } catch (err) {
      setServerError(err.message);
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {serverError && <div className="server-error">{serverError}</div>}
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" value={values.name} onChange={handleChange}
          className={errors.name ? 'error' : ''} placeholder="Full name" />
        {errors.name && <p className="form-error">{errors.name}</p>}
      </div>
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={values.email} onChange={handleChange}
          className={errors.email ? 'error' : ''} placeholder="email@example.com" />
        {errors.email && <p className="form-error">{errors.email}</p>}
      </div>
      <div className="form-group">
        <label htmlFor="department">Department</label>
        <select id="department" name="department" value={values.department} onChange={handleChange}
          className={errors.department ? 'error' : ''}>
          <option value="">Select department…</option>
          {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
        {errors.department && <p className="form-error">{errors.department}</p>}
      </div>
      <div className="form-group">
        <label htmlFor="role">Role</label>
        <input id="role" name="role" value={values.role} onChange={handleChange}
          className={errors.role ? 'error' : ''} placeholder="e.g. Senior Engineer" />
        {errors.role && <p className="form-error">{errors.role}</p>}
      </div>
      <div className="form-group">
        <label htmlFor="hire_date">Hire Date</label>
        <input id="hire_date" name="hire_date" type="date" value={values.hire_date} onChange={handleChange}
          className={errors.hire_date ? 'error' : ''} />
        {errors.hire_date && <p className="form-error">{errors.hire_date}</p>}
      </div>
      <div className="form-actions">
        <button type="button" className="btn-secondary" onClick={onCancel} disabled={saving}>Cancel</button>
        <button type="submit" className="btn-primary" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
      </div>
    </form>
  );
}
