import { useState, useEffect } from 'react';
import Card from '../components/Card.jsx';

export default function Surprise(prop) {
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const cardColors = ['#c2d67c', '#f28b82', '#fbbc04', '#8ab4f8', '#c58af9'];

  useEffect(() => {
    const fetchRandomMeal = async () => {
      setLoading(true);
      try {
        const res = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
        const data = await res.json();

        if (Array.isArray(data?.meals) && data.meals[0]) {
          const rawMeal = data.meals[0];
          setMeal({
            id: rawMeal.idMeal,
            name: rawMeal.strMeal,
            origin: rawMeal.strArea,
            category: rawMeal.strCategory,
            image: rawMeal.strMealThumb,
            backgroundColor: cardColors[Math.floor(Math.random() * cardColors.length)],
          });
        } else {
          setMeal(null);
        }
      } catch (err) {
        console.error('Error fetching the meal:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRandomMeal();
  }, []);

  if (loading) return <p>Loading meal...</p>;
  if (!meal) return <p>Meal not found. Refresh page.</p>;

  return (
    <>
      <h2>Random Food:</h2>
      <Card
        key={meal.id}
        backgroundColor={meal.backgroundColor}
        image={meal.image}
        name={meal.name}
        origin={meal.origin}
        category={meal.category}
        onSave={() => prop.onSave(meal)}
      />
    </>
  );
}
