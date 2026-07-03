type MetricCellProps = {
  label?: string
  value: string
  className?: string
}

function MetricCell({ label, value, className = '' }: MetricCellProps) {
  return (
    <span className={['metric-cell', className].filter(Boolean).join(' ')}>
      {label ? <span className="metric-cell__label">{label}</span> : null}
      <span className="metric-cell__value">{value}</span>
    </span>
  )
}

export default MetricCell
