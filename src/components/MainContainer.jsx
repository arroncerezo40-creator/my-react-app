import UserCard from './UserCard';
import StatsCard from './StatsCard';

function MainContainer({ user, stats }) {
  return (
    <main className="main-container">
      <h2>Welcome to the Dashboard</h2>
      
      <div className="content-grid">
        {/* Child Component 1 */}
        <UserCard user={user} />
        
        {/* Child Component 2 */}
        <StatsCard stats={stats} />
      </div>
    </main>
  );
}

export default MainContainer;