
import Favourite from "./components/Favourite";
import Navbar from "./components/Navbar";
import Recipe from "./components/Recipe";
import RecipeDetails from "./components/RecipeDetails";
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";



function App() {
   const[like, setLike] = useState([]);
   const [searchFood, setSearchFood] = useState("");
   const [theme, setTheme] = useState("light");

useEffect(() => {
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}, [theme]);

  const toggle = (item)=>{
    const exist = like.some(f=> f.id === item.id);
  
    if(exist){
      setLike(like.filter(f=> f.id !== item.id))
    }else{
      setLike([...like, item])
    }
  }
  return (
    <>
        <Navbar like={like} searchFood={searchFood} setSearchFood={setSearchFood} theme={theme} setTheme={setTheme}/>
        <Routes>
          <Route path="/" element={<Recipe toggle={toggle} like={like} searchFood={searchFood}/>} />
          <Route path="/recipes/:id" element={<RecipeDetails />} />
          <Route path="/favourite" element={<Favourite like={like} setLike={setLike}/>}/>
        </Routes>
    </>
  );
}

export default App;
