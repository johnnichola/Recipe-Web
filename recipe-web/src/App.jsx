import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import InputField from './components/InputField';
import CardList from './components/CardList.jsx';
import Home from './pages/Home.jsx';
import Saved from './pages/Saved.jsx';
import Surprise from './pages/Surprise.jsx';
import Focus from './pages/Focus.jsx';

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

  // localStorage.removeItem(SAVED_FOOD_KEY);
  const [savedIds, setSavedIds] = useState(() => 
  {
    const existing = localStorage.getItem(SAVED_FOOD_KEY);
    return existing ? JSON.parse(existing).map(Number) : [];
  });
  const saveFoodId = (foodId) => 
  {
    const numericId = Number(foodId);
    if(savedIds.includes(numericId)) return savedIds;

    const updatedIds = [...savedIds, numericId];
    setSavedIds(updatedIds);
    localStorage.setItem(SAVED_FOOD_KEY, JSON.stringify(updatedIds));
    
    return updatedIds;
  }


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
    const currentList = saveFoodId(selectedMeal.id);
    console.log('Saved Meals: ', currentList);
  }

  if(loading)
    return <p>Loading 5 random meals...</p>;

  return (
    <>
      <Header />
      <InputField />

      <Routes>
        <Route path='/' element={<Home meals={meals} onSave={handleSave}/> } />
        <Route path='/saved' element={<Saved meals={savedIds} /> } />
        <Route path='/surprise' element={<Surprise onSave={handleSave}/> } />
        <Route path='/focus' element={<Focus onSave={handleSave} />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  )
}

export default App
