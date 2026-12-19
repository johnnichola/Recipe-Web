import Card from './Card';

export default function CardList(prop)
{
    console.log("Prop: " + prop);
    return(
        <div className="food-list">
            {prop.items.map((item, index) => (
                <Card
                    key={item.id || index}
                    backgroundColor={item.backgroundColor}
                    image={item.image}
                    name={item.name}
                    origin={item.origin}
                    category={item.category}
                    onSave={() => prop.onSave(item)}
                />
            ))}
        </div>
    );
}