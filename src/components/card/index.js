import { useNavigate } from 'react-router-dom'
import './style.css'

export function Card({ title, description, icon, route, image }) {
    const navigate = useNavigate()

    const handleClick = () => {
        if (route) {
            navigate(route)
        }
    }

    return (
        <div className="card" onClick={handleClick}>
            {image && (
                <div className="card-image">
                    <img src={image} alt={title} />
                </div>
            )}
            {icon && (
                <div className="card-icon">
                    {icon}
                </div>
            )}
            <div className="card-content">
                <h3 className="card-title">{title}</h3>
                <p className="card-description">{description}</p>
            </div>
        </div>
    )
}