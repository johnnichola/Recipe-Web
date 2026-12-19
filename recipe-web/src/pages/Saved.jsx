import { useState, useEffect } from 'react';
import CardList from '../components/CardList.jsx';

export default function Saved(prop) {
  const [savedMeals, setSavedMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  const cardColors = ['#c2d67c', '#f28b82', '#fbbc04', '#8ab4f8', '#c58af9'];

  useEffect(() => {
    const fetchSavedMeals = async () => {
      if (!prop.meals || prop.meals.length === 0) 
      {
        setSavedMeals([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      try 
      {
        const requests = prop.meals.map((id) =>
        {
            console.log("ID: " + id);
            return fetch(`https://themealdb.com/api/json/v1/1/lookup.php?i=${id}`).then(
              (res) => 
                {
                    console.log("ID is valid: " + id);
                    return res.json();
                }
            )
            .catch((err) => console.log(err));
        }
        );

        const responses = await Promise.all(requests);

        const formattedMeals = responses
          .filter((data) => Array.isArray(data?.meals) && data.meals[0])
          .map((data, index) => {
            const meal = data.meals[0];
            return {
              id: meal.idMeal,
              name: meal.strMeal,
              origin: meal.strArea,
              category: meal.strCategory,
              image: meal.strMealThumb,
              backgroundColor: cardColors[index % cardColors.length],
            };
          });

        setSavedMeals(formattedMeals);
      } 
      catch (error)  
      { 
        console.error('Error fetching saved meals:', error);
      }
      finally 
      {
        setLoading(false);
      }
    };

    fetchSavedMeals();
  }, [prop.meals]);

  if (loading) 
    return <p>Loading saved meals...</p>;

  return (
    <div className="saved-page">
      <h2>Saved Meals</h2>
      {savedMeals.length === 0 ? (
        <p>No saved meals yet!</p>
      ) : (
        <CardList items={savedMeals} onSave={() => {}} />
      )}
    </div>
  );
}
