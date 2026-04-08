


import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom';
import Activities from './components/Activities';
import Leaderboard from './components/Leaderboard';
import Teams from './components/Teams';
import Users from './components/Users';
import Workouts from './components/Workouts';
import octofitLogo from './octofitapp-small.png';


function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4 shadow">
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
            <img src={octofitLogo} alt="Octofit Logo" className="octofit-logo" />
            Octofit Tracker
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item"><NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/activities">Activities</NavLink></li>
              <li className="nav-item"><NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/leaderboard">Leaderboard</NavLink></li>
              <li className="nav-item"><NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/teams">Teams</NavLink></li>
              <li className="nav-item"><NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/users">Users</NavLink></li>
              <li className="nav-item"><NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/workouts">Workouts</NavLink></li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/activities" element={<Activities />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/users" element={<Users />} />
          <Route path="/workouts" element={<Workouts />} />
          <Route path="/" element={
            <div className="text-center mt-5">
              <div className="card shadow p-4">
                <h1 className="display-4 mb-3">Welcome to <span className="text-primary">Octofit Tracker</span></h1>
                <p className="lead">Track your fitness, join teams, and compete on the leaderboard!</p>
                <div className="d-flex justify-content-center gap-3 mt-4">
                  <Link to="/activities" className="btn btn-primary btn-lg">View Activities</Link>
                  <Link to="/leaderboard" className="btn btn-success btn-lg">Leaderboard</Link>
                  <Link to="/teams" className="btn btn-info btn-lg">Teams</Link>
                  <Link to="/users" className="btn btn-secondary btn-lg">Users</Link>
                  <Link to="/workouts" className="btn btn-warning btn-lg">Workouts</Link>
                </div>
              </div>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
