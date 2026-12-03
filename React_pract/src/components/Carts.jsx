
import { useEffect, useState } from "react";
import Header from "./Header";

function Carts(){

    let [cart,setCart] = useState([]);

    useEffect(()=>{
        fetch("https://dummyjson.com/carts")
        .then((data)=>{
            return data.json();
        })
        .then((res)=>{
            console.log(res.carts)
            setCart(res.carts)
        })
        .catch((err)=>{
            console.log(err)
        })
    },[])

    return(
        <>
        <Header/>
            <h1>Carts</h1>

            <div className="all-carts">
            {
                cart.map((ele,ind,arr)=>{
                    return(
                        <>
                        <div key={ele.id}>
                            <div className="cart-box">
                                <h2>Cart ID: {ele.id}</h2>
                                {
                                    ele.products.map((item,ind)=>{
                                        return(
                                            <>
                                            <div className="cart-product">
                                                <img src={item.thumbnail} alt="" />
                                                <h3>{item.title}</h3>
                                                <p>Price: ${item.price}</p>
                                                <p>Quantity: {item.quantity}</p>
                                            </div>
                                            </>
                                        )
                                    })
                                }
                                <h2>Total: ${ele.total}</h2>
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

export default Carts;
