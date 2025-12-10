const Favourite = ({ like, setLike }) => {
  
  const removeBtn = (id) => {
    setLike(like.filter((item) => item.id !== id));
  };
  
  
  return (
    <div>
      <h2 className="m-4 text-3xl font-bold">Your Favourites</h2>

      {like.length === 0 && <p>No favourites yet.</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 m-4 gap-10">
        {like.map(item => (
          <div className="card" key={item.id}>
          <h3 className="text-2xl"><b>{item.name}</b></h3>
            <img src={item.image} className="w-80"/>
            <button className="bg-red-500 p-1 rounded-2xl mt-2 border-none hover:bg-red-600" onClick={()=> removeBtn(item.id)}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favourite;
