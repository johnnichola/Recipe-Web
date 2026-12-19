import { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import InputField from './components/InputField';
import CardList from './components/CardList.jsx';

const SAVED_FOOD_KEY = "SAVED-FOODS";

const foodItems = 
[
    {
      id: 1,
      backgroundColor: '#c2d67c',
      image: "https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg",
      name: 'Food Name',
      origin: 'origin',
      category: 'category',
    },
    {
      id: 2,
      backgroundColor: '#f28b82',
      image: "https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg",
      name: 'Second Food',
      origin: 'origin',
      category: 'category',
    },
];

function App() {

  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  const cardColors = ['#c2d67c', '#f28b82', '#fbbc04', '#8ab4f8', '#c58af9'];

  useEffect(() => 
  {
    const fetchRandomMeals = async () => {
      try {
        const requests = Array.from({ length: 5 }, () =>
          fetch('https://www.themealdb.com/api/json/v1/1/random.php').then((res) =>
            res.json()
          )
        );
        const responses = await Promise.all(requests);
        const formattedMeals = responses.map((data, index) => {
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

        setMeals(formattedMeals);
      } catch (error) {
        console.error('Error fetching meals:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRandomMeals();
  }, []);

  const handleSave =(selectedMeal) => 
  {
    const id = selectedMeal.id;
    localStorage.setItem(SAVED_FOOD_KEY, id);
    console.log('Saved Meal: ', id);
  }

  if(loading)
    return <p>Loading 5 random meals...</p>;

  return (
    <>
      <Header />
      <InputField />

      <h2>Featured Recipes: </h2>
      <CardList items={meals} onSave={handleSave} />
    </>
  )
}

export default App
