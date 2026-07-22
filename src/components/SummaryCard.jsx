function SummaryCard({ label, value, icon, accent }) {
  return (
    <div className="summary-card">
      <div className={`summary-card-icon ${accent ? `summary-card-icon-${accent}` : ''}`}>
        {icon}
      </div>
      <div className="summary-card-body">
        <p className="summary-card-label">{label}</p>
        <p className="summary-card-value">{value}</p>
      </div>
    </div>
  )
}

export default SummaryCard
