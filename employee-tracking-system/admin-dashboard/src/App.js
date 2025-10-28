import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// Placeholder pages
const Dashboard = () => <h2>Dashboard</h2>;
const Employees = () => <h2>Employees</h2>;
const Shifts = () => <h2>Shifts</h2>;
const Geofences = () => <h2>Geofences</h2>;
const Reports = () => <h2>Reports</h2>;

/**
 * Root component for the admin dashboard. This sets up a simple
 * navigation menu and routes to placeholder pages for the various
 * management functions. Future development will replace these
 * placeholders with fully featured components.
 */
function App() {
  return (
    <Router>
      <div style={{ display: 'flex' }}>
        <nav
          style={{
            width: '200px',
            padding: '1rem',
            background: '#f4f4f4',
          }}
        >
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li>
              <Link to="/">Dashboard</Link>
            </li>
            <li>
              <Link to="/employees">Employees</Link>
            </li>
            <li>
              <Link to="/shifts">Shifts</Link>
            </li>
            <li>
              <Link to="/geofences">Geofences</Link>
            </li>
            <li>
              <Link to="/reports">Reports</Link>
            </li>
          </ul>
        </nav>
        <main style={{ flexGrow: 1, padding: '1rem' }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/shifts" element={<Shifts />} />
            <Route path="/geofences" element={<Geofences />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;