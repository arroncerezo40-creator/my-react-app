function Header({ user }) {
  return (
    <header className="header">
      <div className="header-content">
        <h1>Component Hierarchy Lab</h1>
        <div className="user-info">
          <span className="avatar">{user.avatar}</span>
          <div>
            <p className="username">{user.name}</p>
            <p className="role">{user.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;