import { useNavigate } from 'react-router-dom'
import './SegmentCard.css'

const SegmentCard = ({ name, icon, color }) => {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate('/compare-csv', { state: { selectedSegment: name } })
  }

  return (
    <div 
      className="segment-card"
      onClick={handleClick}
      style={{ '--segment-color': color }}
    >
      <div className="segment-icon">{icon}</div>
      <h3 className="segment-name">{name}</h3>
      <div className="segment-arrow">→</div>
    </div>
  )
}

export default SegmentCard
