
import { useEffect, useState } from "react";
import Header from "./Header";

function Quotes(){

    let [quote,setQuote] = useState([]);

    useEffect(()=>{
        fetch("https://dummyjson.com/quotes")
        .then((data)=>{
            return data.json();
        })
        .then((res)=>{
            console.log(res.quotes)
            setQuote(res.quotes)
        })
        .catch((err)=>{
            console.log(err)
        })
    },[])

    return(
        <>
        <Header/>
            <h1>Quotes</h1>

            <div className="all-quotes">
            {
                quote.map((ele,ind,arr)=>{
                    return(
                        <>
                        <div key={ele.id}>
                            <div className="quote-box">
                                <h3>"{ele.quote}"</h3>
                                <h2>— {ele.author}</h2>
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

export default Quotes;
