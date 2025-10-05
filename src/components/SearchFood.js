// import { useState, useEffect } from "react";
// import { useParams } from "react-router"



// export default function SearchFood(){
    
//     const {id} = useParams();
    
//     const [food,setFood] = useState("")
//     const [RestData, setRestData] = useState([]);


//     useEffect(()=>{
        
//             async function fetchData() {
               
//                const proxyServer = "https://cors-anywhere.herokuapp.com/"
//                const swiggyAPI = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
//                const response = await fetch(proxyServer+swiggyAPI);
//                const data = await response.json();
//                const tempData = data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
//                const filterData = tempData.filter((items)=> 'title' in items?.card?.card)
//                console.log(filterData);
//                setRestData(filterData);
//             }


           
//             fetchData();
//         },[])




//     return(
//         <div className="w-[80%] mx-auto mt-20">
//             <input className="w-full pl-10 py-4 text-2xl bg-gray-200 rounded-2xl border"  placeholder="Search here" onChange={(e)=>setFood(e.target.value)}></input>
//         </div>
//     )
// }

import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import RestInfo from "./RestInfo";

export default function SearchFood() {
  const { id } = useParams();
  const [food, setFood] = useState(""); // search value
  const [allItems, setAllItems] = useState([]); // all food items

  // Fetching menu data on mount
  useEffect(() => {
    async function fetchData() {
      const proxyServer = "https://cors-anywhere.herokuapp.com/";
      const swiggyAPI = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;

      try {
        const response = await fetch(proxyServer + swiggyAPI);
        const data = await response.json();

        // Check what you are getting
        console.log("Raw Data:", data);

        const allCards = data?.data?.cards;
        const groupedCard = allCards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards;

        console.log("Grouped Card:", groupedCard);

        // Extract all itemCards safely
        const items = groupedCard
          ?.flatMap((card) => card?.card?.card?.itemCards || []) // Flatten all itemCards
          .map((item) => item.card.info); // Get only info object (name, id, price, etc.)

        console.log("All Items:", items);

        setAllItems(items || []); // Set all items or empty array
      } catch (error) {
        console.error("Error fetching menu:", error);
      }
    }

    fetchData();
  }, [id]);

  // Filter items based on search input
  const filteredItems = allItems.filter((item) =>
    item.name.toLowerCase().includes(food.toLowerCase())
  );

  console.log("Filtered Items:", filteredItems); // Check output

  return (
    <div className="w-[80%] mx-auto mt-20">
      {/* Search Input */}
      <input
        className="w-full pl-10 py-4 text-2xl bg-gray-200 rounded-2xl border"
        placeholder="Search here"
        value={food}
        onChange={(e) => setFood(e.target.value)}
      />

      {/* Display Filtered Items */}
      <div className="mt-10">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <RestInfo key={item.id} restData={item} />
          ))
        ) : (
          <p className="text-center text-xl text-gray-500 mt-10">
            No matching food found
          </p>
        )}
      </div>
    </div>
  );
}
