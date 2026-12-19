import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function Focus(prop)
{
    const location = useLocation();
    const id = location.state?.mealId;

    const [meal, setMeal] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => 
    {
        console.log("Meal ID: " + id);
        const fetchMeal = async () => 
        {
            if(!id)
            {
                setLoading(false);
                return;
            }

            setLoading(true);
            try{
                console.log("Meal id: " + id);
                const res = await fetch(`https://themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
                const data = await res.json();

                if(Array.isArray(data?.meals) && data.meals[0])
                    setMeal(data.meals[0]);
                else
                    setMeal(null);
            }
            catch(err){
                console.error('Error fetching meal details: ', err);
            }
            finally{
                setLoading(false);
            }
        };

        fetchMeal();
    }, [id]);

    if(loading) return <p>Loading recipe...</p>
    if(!meal) return <p>Recipe not found...</p>

    const ingr = [];
    for(let i = 1; i <= 20; i++)
    {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];

        if(ingredient && ingredient.trim() !== '')
        {
            ingr.push(
            {
                name: ingredient.trim(),
                measure: measure ? measure.trim() : ''
            });
        }
    }

    const instrSteps = meal.strInstructions ? meal.strInstructions.split(/\r?\n/).filter((line) => line.trim() !== '') : [];

    return(
        <div className="focus-page">
            <img src={meal.strMealThumb} alt={meal.strMeal} className="focus-hero-img" />

            <div className="focus-header">
                <div className="focus-title-group">
                    <h1 className="focus-title">{meal.strMeal}</h1>
                    <p className="focus-category">{meal.strCategory}</p>
                </div>

                <div className="focus-meta-group">
                    <p className="focus-origin">{meal.strArea}</p>
                    <button
                        className="focus-save-btn"
                        onClick={() => prop.onSave({ id: meal.idMeal, name: meal.strMeal })}>
                        SAVE
                    </button>
                </div>
            </div>

            <div className="focus-body">
                <div className="focus-instructions">
                <h3>Instructions</h3>
                {instrSteps.map((step, index) => 
                (
                    <p key={index}>{step}</p>
                ))}
                </div>

                <table className="focus-table">
                <thead>
                    <tr>
                    <th>Ingredient</th>
                    <th>Measure</th>
                    </tr>
                </thead>
                <tbody>
                    {ingr.map((item, index) => 
                    (
                        <tr key={index}>
                            <td>{item.name}</td>
                            <td>{item.measure}</td>
                        </tr>
                    ))}
                </tbody>
                </table>
            </div>
        </div>
    )
}