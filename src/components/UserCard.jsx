function UserCard({ user }) {
  return (
    <div className="card user-card">
      <h3>User Profile</h3>
      <div className="profile-content">
        <span className="big-avatar">{user.avatar}</span>
        <h4>{user.name}</h4>
        <p>{user.role}</p>
        <p className="join-date">Joined: {user.joinDate}</p>
      </div>
    </div>
  );
}

export default UserCard;