import React, { useEffect, useState } from 'react';

const Activities = () => {
  const [activities, setActivities] = useState([]);
  const codespaceName = process.env.REACT_APP_CODESPACE_NAME;
  const endpoint = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev/api/activities/`
    : `${process.env.REACT_APP_CODESPACE_URL}/api/activities/`;

  useEffect(() => {
    console.log('Fetching Activities from:', endpoint);
    fetch(endpoint)
      .then(res => res.json())
      .then(data => {
        const results = data.results || data;
        setActivities(results);
        console.log('Fetched Activities:', results);
      })
      .catch(err => console.error('Error fetching activities:', err));
  }, [endpoint]);

  return (
    <div className="card mb-4 shadow">
      <div className="card-header bg-primary text-white d-flex align-items-center justify-content-between">
        <h2 className="h4 mb-0">Activities</h2>
        <button className="btn btn-light btn-sm" disabled title="Add Activity (coming soon)"><i className="bi bi-plus-circle"></i> Add</button>
      </div>
      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th scope="col">#</th>
                <th scope="col">Name</th>
                <th scope="col">Description</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {activities.map((activity, idx) => (
                <tr key={activity.id || idx}>
                  <th scope="row">{activity.id || idx + 1}</th>
                  <td>{activity.name || '-'}</td>
                  <td>{activity.description || '-'}</td>
                  <td>
                    <button className="btn btn-outline-primary btn-sm me-2" disabled title="Edit (coming soon)"><i className="bi bi-pencil"></i> Edit</button>
                    <button className="btn btn-outline-danger btn-sm" disabled title="Delete (coming soon)"><i className="bi bi-trash"></i> Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Activities;
