
import { useEffect, useState } from "react";
import Header from "./Header";

function Products(){
    let[prod,setprod]=useState([])

    useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then((data)=>{
            return data.json()
        })
        .then((res)=>{
            console.log(res.products)
            setprod(res.products)
        })
        .catch((err)=>{
            console.log(err)
        })
    },[])

    return(
        <>
        <Header/>
            <h1>Products</h1>

            <div className="all-products">
            {
                prod.map((ele,ind,arr)=>{
                    return(
                        <>
                        <div className="prod-cont">
                            <div className="prod-box">
                                <h2>{ele.title}</h2>
                                <img src={ele.images[0]} alt="" />
                                <h3>{ele.category}</h3>
                                <h3>{ele.price}</h3>
                            </div>
                        </div>
                        </>
                    )
                })
            }
            </div>
        </>
    )
}

export default Products;
