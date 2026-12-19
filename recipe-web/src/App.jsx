import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer.jsx';
import InputField from './components/InputField';
import Home from './pages/Home.jsx';
import Saved from './pages/Saved.jsx';
import Surprise from './pages/Surprise.jsx';
import Focus from './pages/Focus.jsx';

const SAVED_FOOD_KEY = "SAVED-FOODS";

function App() {
  const navigate = useNavigate();

  const [savedIds, setSavedIds] = useState(() => {
    const existing = localStorage.getItem(SAVED_FOOD_KEY);
    return existing ? JSON.parse(existing).map(Number) : [];
  });

  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  const cardColors = ['#c2d67c', '#f28b82', '#fbbc04', '#8ab4f8', '#c58af9'];

  const formatMeals = (rawMeals) => {
    return rawMeals.map((meal, index) => ({
      id: meal.idMeal,
      name: meal.strMeal,
      origin: meal.strArea,
      category: meal.strCategory,
      image: meal.strMealThumb,
      backgroundColor: cardColors[index % cardColors.length],
    }));
  };

  const fetchRandomMeals = async () => {
    setLoading(true);
    try {
      const requests = Array.from({ length: 5 }, () =>
        fetch('https://www.themealdb.com/api/json/v1/1/random.php').then((res) =>
          res.json()
        )
      );
      const responses = await Promise.all(requests);
      const rawMeals = responses.map((data) => data.meals[0]);
      setMeals(formatMeals(rawMeals));
    } catch (error) {
      console.error('Error fetching meals:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRandomMeals();
  }, []);

  const saveFoodId = (foodId) => {
    const numericId = Number(foodId);
    if (savedIds.includes(numericId))
    {
      alert("Already Saved Meal");
      return savedIds;
    } 

    const updatedIds = [...savedIds, numericId];
    setSavedIds(updatedIds);
    localStorage.setItem(SAVED_FOOD_KEY, JSON.stringify(updatedIds));
    alert("Saved Meal");
    return updatedIds;
  };

  const handleSave = (selectedMeal) => {
    const currentList = saveFoodId(selectedMeal.id);
    console.log('Saved Meals:', currentList);
  };

  const handleSearch = async (searchText) => {
    navigate('/');
    if (!searchText.trim()) {
      fetchRandomMeals();
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchText)}`
      );
      const data = await res.json();

      if (Array.isArray(data?.meals)) {
        setMeals(formatMeals(data.meals));
      } else {
        setMeals([]);
      }
    } catch (err) {
      console.error("Error finding meal:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <InputField onSearch={handleSearch} />

      <Routes>
        <Route path='/' element={<Home meals={meals} loading={loading} onSave={handleSave} />} />
        <Route path='/saved' element={<Saved meals={savedIds} />} />
        <Route path='/surprise' element={<Surprise onSave={handleSave} />} />
        <Route path='/focus' element={<Focus onSave={handleSave} />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
