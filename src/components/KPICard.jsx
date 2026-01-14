import './KPICard.css'

const KPICard = ({ title, value, icon, color }) => {
  return (
    <div className="kpi-card">
      <div className="kpi-icon" style={{ backgroundColor: `${color}20`, color }}>
        <span style={{ fontSize: '2rem' }}>{icon}</span>
      </div>
      <div className="kpi-content">
        <h3 className="kpi-title">{title}</h3>
        <p className="kpi-value">{value}</p>
      </div>
    </div>
  )
}

export default KPICard
