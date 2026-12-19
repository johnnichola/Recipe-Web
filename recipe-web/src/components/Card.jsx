import { useNavigate } from 'react-router-dom';

export default function Card(prop)
{
    const navigate = useNavigate();
    const handleCardClick = () => navigate('/focus', {state: {mealId: prop.id }});
    const handleSaveClick = (e) => 
    {
        e.stopPropagation();
        prop.onSave();
    }

    return(
        <div className="food-card" style={{ backgroundColor: prop.backgroundColor, cursor: 'pointer' }} onClick={handleCardClick}>
            <img src={prop.image} alt={prop.name} className="food-img" />

            <div className="food-info">
                <div className="food-header">
                    <h3 className="food-name">{prop.name}</h3>
                    <p className="food-origin">from {prop.origin}</p>
                </div>
                <p className="food-category">{prop.category}</p>
            </div>

            <button className="save-btn" onClick={handleSaveClick}>Save</button>
        </div>
    );
}