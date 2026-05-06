export function ProfileCard({ user }) {
  return (
    <div className="profile-card">
      <div className="profile-image">
        <img 
          src={user.picture?.large} 
          alt={`${user.name.first} ${user.name.last}`} 
        />
      </div>
      <div className="profile-content">
        <h2 className="profile-name">
          {user.name.title} {user.name.first} {user.name.last}
        </h2>
        <p className="profile-email">{user.email}</p>
        <div className="profile-details">
          <div className="detail-item">
            <span className="detail-label">Phone</span>
            <span className="detail-value">{user.phone}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Country</span>
            <span className="detail-value">{user.location.country}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Postcode</span>
            <span className="detail-value">{user.location.postcode}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
