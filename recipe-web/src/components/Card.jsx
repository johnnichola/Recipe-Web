export default function Card(prop)
{
    return(
        <div className="food-card" style={{ backgroundColor: prop.backgroundColor }}>
            <img src={prop.image} alt={prop.name} className="food-img" />

            <div className="food-info">
                <div className="food-header">
                    <h3 className="food-name">{prop.name}</h3>
                    <p className="food-origin">from {prop.origin}</p>
                </div>
                <p className="food-category">{prop.category}</p>
            </div>

            <button className="save-btn" onClick={prop.onSave}>Save</button>
        </div>
    );
}