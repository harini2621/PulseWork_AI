import { useEffect, useState } from "react"
import Header from "./Header";

function Recipes(){

    let [food,setFood] = useState([]);

    useEffect(()=>{
        fetch("https://dummyjson.com/recipes")
        .then((data)=>{
            return data.json();
        })
        .then((res)=>{
            console.log(res.recipes)
            setFood(res.recipes)
        })
        .catch((err)=>{
            console.log(err)
        })
    },[])

    return(
        <>
        <Header/>
            <h1>Recipes</h1>

            <div className="all-recipes">
            {
                food.map((ele,ind,arr)=>{
                    return(
                        <div key={ele.id}>
                            <div className="recipe-cont">
                                <div className="food-box">
                                    <h2>{ele.name}</h2>
                                    <img src={ele.image} alt="" />
                                    <h2>Rating: {ele.rating}⭐</h2>
                                </div>

                                <div className="ingredients">
                                    <h3>Cuisine: {ele.cuisine}</h3>
                                    <h3>Ingredients</h3>
                                    {
                                        ele.ingredients.map((item,ind)=>{
                                            return <p key={ind}>{item}</p>
                                        })
                                    }
                                </div>
                            </div>
                        </div>
                    )
                })
            }
            </div>
        </>
    )
}

export default Recipes