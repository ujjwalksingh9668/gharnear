function StatCard({ icon, title, value, trend, trendColor = "green" }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div className="stat-content">
        <h3 className="stat-value">{value}</h3>
        <p className="stat-title">{title}</p>
        {trend && (
          <p className={`stat-trend trend-${trendColor}`}>
            {trend}
          </p>
        )}
      </div>
    </div>
  )
}

export default StatCard
