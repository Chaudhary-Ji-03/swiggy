import { useEffect, useState } from "react";
import RestCard from "./RestCard";
import Shimmer from "./Shimmer";

export default function Restaurant() {
    const [restData, setRestData] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const proxyServer = "https://cors-anywhere.herokuapp.com/";
                const swiggyAPI = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true";
                
                const response = await fetch(proxyServer + swiggyAPI);
                
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                
                const data = await response.json();
                
                const restaurants = data?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
                setRestData(restaurants);
            } catch (err) {
                console.error("Error fetching restaurant data:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    if (error) {
        return <p className="text-red-500 text-center mt-5">Error: {error}</p>;
    }

    return (
        <div className="flex flex-wrap w-[80%] mx-auto mt-20 gap-5">
            {loading
                ? <Shimmer />
                : restData.map((restInfo) => (
                    <RestCard key={restInfo?.info?.id} restInfo={restInfo} />
                ))
            }
        </div>
    );
}
