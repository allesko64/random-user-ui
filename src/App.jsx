import "./App.css";
import { ProfileCard } from "./components/ProfileCard";
import { useUsers } from "./hooks/useUsers";

export default function App() {
  const { users, loading, error } = useUsers();

  return (
    <div>
      <h1>User Profile</h1>
      
      {loading && <p className="status-message loading">Loading users...</p>}
      
      {error && <p className="status-message error">Error: {error}</p>}
      
      {!loading && !error && users.length === 0 && (
        <p className="status-message">No users found</p>
      )}
      
      {!loading && users.length > 0 && (
        <div className="users-container">
          {users.map((user) => (
            <ProfileCard key={user.login.uuid} user={user} />
          ))}
        </div>
      )}
    </div>
  );
}

