
import { useEffect, useState } from "react";
import Header from "./Header";

function Posts(){

    let [post,setPost] = useState([]);

    useEffect(()=>{
        fetch("https://dummyjson.com/posts")
        .then((data)=>{
            return data.json();
        })
        .then((res)=>{
            console.log(res.posts)
            setPost(res.posts)
        })
        .catch((err)=>{
            console.log(err)
        })
    },[])

    return(
        <>
        <Header/>
            <h1>Posts</h1>

            <div className="all-posts">
            {
                post.map((ele,ind,arr)=>{
                    return(
                        <>
                        <div key={ele.id}>
                            <div className="post-box">
                                <img src={`https://picsum.photos/seed/${ele.id}/400/200`} alt="" />
                                <h2>{ele.title}</h2>
                                <p>{ele.body}</p>
                                <h3>Views: {ele.views}</h3>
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

export default Posts;
