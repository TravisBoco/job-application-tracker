import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [applications, setApplications] = useState([]);
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState('NOT_APPLIED');

  const [editingId, setEditingId] = useState(null);
  const [editCompany, setEditCompany] = useState('');
  const [editRole, setEditRole] = useState('');
  const [editStatus, setEditStatus] = useState('NOT_APPLIED');
  const total = applications.length;
  const applied = applications.filter((a) => a.status === "APPLIED").length;
  const interviews = applications.filter(
    (a) => a.status === "INTERVIEW" || a.status === "FINAL_INTERVIEW"
  ).length;
  const offers = applications.filter((a) => a.status ==="OFFER").length;
  const rejected = applications.filter((a) => a.status === "REJECTED").length;


  useEffect(() => {
    loadApplications();
  }, []);

  function loadApplications() {
    fetch("http://localhost:8080/api/applications")
      .then((response) => response.json())
      .then((data) => setApplications(data));
  }

  function addApplication() {
    fetch("http://localhost:8080/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ company: company, role: role, status: status }),
    })
      .then((response) => response.json())
      .then(() => {
        loadApplications();
        setCompany('');
        setRole('');
        setStatus('NOT_APPLIED');
      });
  }

  function deleteApplication(id) {
    fetch("http://localhost:8080/api/applications/" + id, {
      method: "DELETE",
    })
      .then(() => loadApplications());
  }

  function startEditing(app) {
    setEditingId(app.id);
    setEditCompany(app.company);
    setEditRole(app.role);
    setEditStatus(app.status);
  }

  function cancelEditing() {
    setEditingId(null);
  }

  function saveEditing(id) {
    fetch("http://localhost:8080/api/applications/" + id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ company: editCompany, role: editRole, status: editStatus }),
    })
      .then((response) => response.json())
      .then(() => {
        loadApplications();
        setEditingId(null);
      });
  }

  return (
    <div className="app">
      <h1>Job Application Tracker</h1>
      <div className="stats">
        <div className="stat-card">
          <span className="stat-label">Total</span>
          <span className="stat-value">{total}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Applied</span>
          <span className="stat-value">{applied}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Interviews</span>
          <span className="stat-value">{interviews}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Offers</span>
          <span className="stat-value">{offers}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Rejected</span>
          <span className="stat-value">{rejected}</span>
        </div>
      </div>

      <div className="form">
        <input
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        <input
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="NOT_APPLIED">Not Applied</option>
          <option value="APPLIED">Applied</option>
          <option value="ONLINE_ASSESSMENT">Online Assessment</option>
          <option value="INTERVIEW">Interview</option>
          <option value="FINAL_INTERVIEW">Final Interview</option>
          <option value="OFFER">Offer</option>
          <option value="REJECTED">Rejected</option>
        </select>
        <button onClick={addApplication}>Add</button>
      </div>

      <ul>
        {applications.map((app) => (
          <li key={app.id}>
            {editingId === app.id ? (
              <div className="edit-row">
                <input
                  value={editCompany}
                  onChange={(e) => setEditCompany(e.target.value)}
                />
                <input
                  value={editRole}
                  onChange={(e) => setEditRole(e.target.value)}
                />
                <select value={editStatus} onChange={(e) => setEditStatus(e.target.value)}>
                  <option value="NOT_APPLIED">Not Applied</option>
                  <option value="APPLIED">Applied</option>
                  <option value="ONLINE_ASSESSMENT">Online Assessment</option>
                  <option value="INTERVIEW">Interview</option>
                  <option value="FINAL_INTERVIEW">Final Interview</option>
                  <option value="OFFER">Offer</option>
                  <option value="REJECTED">Rejected</option>
                </select>
                <button onClick={() => saveEditing(app.id)}>Save</button>
                <button onClick={cancelEditing}>Cancel</button>
              </div>
            ) : (
              <>
                <span className="job-info">
                  <strong>{app.company}</strong> - {app.role}
                </span>
                <span className={"badge badge-" + app.status}>
                  {app.status.replace(/_/g, " ")}
                </span>
                <span>
                  <button onClick={() => startEditing(app)}>Edit</button>
                  <button onClick={() => deleteApplication(app.id)}>Delete</button>
                </span>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;