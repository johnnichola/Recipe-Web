import CardList from '../components/CardList.jsx';

export default function Home(prop)
{
    if(prop.loading)
        return <p>Loading recipes...</p>
    
    if(prop.meals.length === 0)
        return <p>No recipes found. Try searching for something else.</p>
        
    return(
        <div>
            <h2>Featured Meals:</h2>
            <CardList items={prop.meals} onSave={prop.onSave} />
        </div>
    )
}