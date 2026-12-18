import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import InputField from './components/InputField';
import Card from './components/Card';

const myData = 
{
  backgroundColor: '#C9DA82',
  foodName: 'Spaghetti Carbonara',
  foodOrigin: 'Italy',
  foodCategory: 'Pasta',
  foodImage: 'https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg'
}

function App() {

  return (
    <>
      <Header />
      <InputField />
      <Card backgroundColor={myData.backgroundColor} name={myData.foodName} origin={myData.foodOrigin} category={myData.foodCategory} image={myData.foodImage} />
    </>
  )
}

export default App
