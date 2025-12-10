import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Recipe = ({ toggle, like, searchFood }) => {
  const [food, setFood] = useState([]);

  const filtered = food.filter((f) =>
    (f.name || "")
      .toString()
      .toLowerCase()
      .includes((searchFood ?? "").toString().toLowerCase())
  );
  

  useEffect(() => {
    fetch('https://dummyjson.com/recipes')
      .then(res => res.json())
      .then((json) => {
        setFood(json.recipes || []);
      })
      .catch(() => setFood([]));
  }, []);

  return (
    <div>
      <h1 className="font-bold text-3xl m-3">Food Recipe</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-4 ">
        {filtered.map((item) => (
          <div 
            key={item.id}
            className="bg-white shadow-md rounded-lg p-4 hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
           
            <i
              className={`fa-heart ms-4 cursor-pointer ${
                like.some(f => f.id === item.id)
                  ? "fa-solid text-red-500"
                  : "fa-regular"
              }`}
              onClick={(e) => {
                e.preventDefault(); 
                toggle(item);
              }}
            ></i>

            <Link to={`/recipes/${item.id}`}>
              <h3 className="font-semibold mb-2">{item.name || "No title"}</h3>

              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover mb-2"
                />
              ) : (
                <p className="text-gray-500">No Image</p>
              )}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Recipe;
