import { useState, useEffect, useCallback } from 'react';
import { fetchEmployees, createEmployee, updateEmployee, deleteEmployee } from './api';
import Modal from './components/Modal';
import EmployeeForm from './components/EmployeeForm';
import ConfirmDialog from './components/ConfirmDialog';
import './index.css';

const DEPARTMENTS = ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Design', 'Legal'];

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [deletingEmployee, setDeletingEmployee] = useState(null);
  const [confirming, setConfirming] = useState(false);

  const loadEmployees = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchEmployees(departmentFilter);
      setEmployees(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [departmentFilter]);

  useEffect(() => { loadEmployees(); }, [loadEmployees]);

  const filteredEmployees = employees.filter(emp => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      emp.name.toLowerCase().includes(q) ||
      emp.email.toLowerCase().includes(q) ||
      emp.role.toLowerCase().includes(q)
    );
  });

  async function handleSave(values) {
    if (editingEmployee) {
      await updateEmployee(editingEmployee.id, values);
    } else {
      await createEmployee(values);
    }
    setShowForm(false);
    setEditingEmployee(null);
    await loadEmployees();
  }

  async function handleDelete() {
    if (!deletingEmployee) return;
    setConfirming(true);
    try {
      await deleteEmployee(deletingEmployee.id);
      setDeletingEmployee(null);
      await loadEmployees();
    } catch (err) {
      setError(err.message);
      setDeletingEmployee(null);
    } finally {
      setConfirming(false);
    }
  }

  function openAdd() { setEditingEmployee(null); setShowForm(true); }
  function openEdit(emp) { setEditingEmployee(emp); setShowForm(true); }
  function closeForm() { setShowForm(false); setEditingEmployee(null); }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Employee Management</h1>
        <button className="btn-primary" onClick={openAdd}>+ Add Employee</button>
      </header>

      {error && <div className="alert-error">{error}</div>}

      <div className="toolbar">
        <input
          type="text"
          placeholder="Search by name, email or role…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select value={departmentFilter} onChange={e => setDepartmentFilter(e.target.value)}>
          <option value="">All Departments</option>
          {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      <div className="table-wrapper">
        {loading ? (
          <div className="loading">Loading…</div>
        ) : filteredEmployees.length === 0 ? (
          <div className="no-data">No employees found.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Role</th>
                <th>Hire Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map(emp => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td><span className="badge">{emp.department}</span></td>
                  <td>{emp.role}</td>
                  <td>{emp.hire_date}</td>
                  <td className="actions">
                    <button className="btn-edit" onClick={() => openEdit(emp)}>Edit</button>
                    <button className="btn-danger" onClick={() => setDeletingEmployee(emp)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showForm && (
        <Modal title={editingEmployee ? 'Edit Employee' : 'Add Employee'} onClose={closeForm}>
          <EmployeeForm
            initial={editingEmployee}
            onSave={handleSave}
            onCancel={closeForm}
          />
        </Modal>
      )}

      {deletingEmployee && (
        <Modal title="Confirm Delete" onClose={() => setDeletingEmployee(null)}>
          <ConfirmDialog
            message={`Are you sure you want to delete ${deletingEmployee.name}?`}
            onConfirm={handleDelete}
            onCancel={() => setDeletingEmployee(null)}
            confirming={confirming}
          />
        </Modal>
      )}
    </div>
  );
}
