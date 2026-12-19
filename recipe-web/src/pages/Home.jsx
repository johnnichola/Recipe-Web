import CardList from '../components/CardList.jsx';

export default function Home(prop)
{
    return(
        <div>
            <h2>Featured Meals:</h2>
            <CardList items={prop.meals} onSave={prop.onSave} />
        </div>
    )
}