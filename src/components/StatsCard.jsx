function StatsCard({ stats }) {
  return (
    <div className="card stats-card">
      <h3>Statistics</h3>
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-item">
            <h4>{stat.value}</h4>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StatsCard;