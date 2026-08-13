import { useState, useEffect } from 'react';
import './App.css';
function App() {
  const [applications, setApplications] = useState([]);
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState('NOT_APPLIED');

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

  return (
    <div  className="app">
      <h1>Job Application Tracker</h1>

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
            {app.company} - {app.role} ({app.status})
            <button onClick={() => deleteApplication(app.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;