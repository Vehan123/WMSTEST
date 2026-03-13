const express = require('express');
const db = require('../db');

const router = express.Router();

// GET /api/employees?department=<dept>
router.get('/', (req, res) => {
  const { department } = req.query;
  try {
    const employees = department && department.trim()
      ? db.prepare('SELECT * FROM employees WHERE department = ? ORDER BY name ASC').all(department.trim())
      : db.prepare('SELECT * FROM employees ORDER BY name ASC').all();
    res.json(employees);
  } catch (err) {
    console.error('GET /employees error:', err);
    res.status(500).json({ error: 'Failed to retrieve employees.' });
  }
});

// GET /api/employees/:id
router.get('/:id', (req, res) => {
  try {
    const employee = db.prepare('SELECT * FROM employees WHERE id = ?').get(req.params.id);
    if (!employee) return res.status(404).json({ error: 'Employee not found.' });
    res.json(employee);
  } catch (err) {
    console.error('GET /employees/:id error:', err);
    res.status(500).json({ error: 'Failed to retrieve employee.' });
  }
});

// POST /api/employees
router.post('/', (req, res) => {
  const { name, email, department, role, hire_date } = req.body;
  if (!name || !email || !department || !role || !hire_date) {
    return res.status(400).json({ error: 'All fields (name, email, department, role, hire_date) are required.' });
  }
  try {
    const result = db.prepare(
      'INSERT INTO employees (name, email, department, role, hire_date) VALUES (?, ?, ?, ?, ?)'
    ).run(name.trim(), email.trim(), department.trim(), role.trim(), hire_date.trim());
    const created = db.prepare('SELECT * FROM employees WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(created);
  } catch (err) {
    if (err.message && err.message.includes('UNIQUE')) {
      return res.status(409).json({ error: 'An employee with this email already exists.' });
    }
    res.status(500).json({ error: 'Failed to create employee.' });
  }
});

// PUT /api/employees/:id
router.put('/:id', (req, res) => {
  const { name, email, department, role, hire_date } = req.body;
  if (!name || !email || !department || !role || !hire_date) {
    return res.status(400).json({ error: 'All fields (name, email, department, role, hire_date) are required.' });
  }
  try {
    const existing = db.prepare('SELECT id FROM employees WHERE id = ?').get(req.params.id);
    if (!existing) return res.status(404).json({ error: 'Employee not found.' });
    db.prepare(
      'UPDATE employees SET name = ?, email = ?, department = ?, role = ?, hire_date = ? WHERE id = ?'
    ).run(name.trim(), email.trim(), department.trim(), role.trim(), hire_date.trim(), req.params.id);
    const updated = db.prepare('SELECT * FROM employees WHERE id = ?').get(req.params.id);
    res.json(updated);
  } catch (err) {
    if (err.message && err.message.includes('UNIQUE')) {
      return res.status(409).json({ error: 'An employee with this email already exists.' });
    }
    res.status(500).json({ error: 'Failed to update employee.' });
  }
});

// DELETE /api/employees/:id
router.delete('/:id', (req, res) => {
  try {
    const existing = db.prepare('SELECT id FROM employees WHERE id = ?').get(req.params.id);
    if (!existing) return res.status(404).json({ error: 'Employee not found.' });
    db.prepare('DELETE FROM employees WHERE id = ?').run(req.params.id);
    res.status(204).send();
  } catch (err) {
    console.error('DELETE /employees/:id error:', err);
    res.status(500).json({ error: 'Failed to delete employee.' });
  }
});

module.exports = router;
