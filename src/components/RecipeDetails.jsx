import React from 'react'
import { useParams } from 'react-router-dom'
import { useState, useEffect  } from 'react'
const RecipeDetails = () => {
    const {id} = useParams()
    const[food, setFood] = useState([]);

    useEffect(() => {
        fetch(`https://dummyjson.com/recipes/${id}`)
          .then(res => res.json())
          .then((data) => setFood(data))
      }, [id]);

      if(!food) return <h1>Loading..</h1>
  return (
    <div className='mt-2 ms-4'>
        <h1 className='text-3xl'><b>{food.name}</b></h1>
        <img src={food.image} className='w-80'/>
        <p className='text-xl'><b>Rating: {food.rating} &#9733;</b></p>
        <p><b>Ingredients: {food.ingredients}</b></p>
        <p className='font-xl font-semibold'>Instructions: {food.instructions}</p>
        <p className='font-xl font-bold'>Preperation Time: {food.prepTimeMinutes} Minutes</p>
        <p className='font-xl font-bold'>Cooking Time: {food.cookTimeMinutes} Minutes</p>
        <p className='font-xl font-bold'>Difficulty: {food.difficulty}</p>
    </div>
  )
}

export default RecipeDetails