const http = require('http');
const fs = require('fs');
const url = require('url');
http.createServer((req,res)=>{
    let parsedUrl = url.parse(req.url,true)
    let id = parsedUrl.query.id;
    console.log(id)
    if(req.url==="/products" && req.method==="GET"){
        //res.end("Loading all Products")
        res.end(fs.readFileSync("products.json","utf-8")
    )
}
    else if(req.url==="/products" && req.method==="POST"){
        //res.end("Generating new product")
        let p="";
        req.on("data",(chunk)=>{
            p = p+chunk;
        })
        req.on("end",()=>{
            let products =  fs.readFileSync("products.json", "utf-8")
            let aob = JSON.parse(products);
            let newProd = JSON.parse(p);
            aob.push(newProd)
            fs.writeFile("products.json",JSON.stringify(aob),(err,data)=>{
                if(!err){
                    res.end("Product created successfully")
                }
                else{
                    res.end(err)
                }
            })
        })
}
    else if(req.url==="/products" && req.method==="PUT"){
        res.end("Updating the product")
    }
    else if(req.url==="/products" && req.method==="PATCH"){
        res.end("Partially updating the product")
    }
    else if(req.url==="/products" && req.method==="DELETE"){
        res.end("Deleting the product")
    }

    else if(req.url==="/recipes" && req.method==="GET" && id===undefined){
        res.end(fs.readFileSync("recipes.json","utf-8")
    )
}
    else if(req.url==="/recipes" && req.method==="POST"){
        let r="";
        req.on("data",(chunk)=>{
            r = r+chunk;
        })
        req.on("end",()=>{
            let recipes =  fs.readFileSync("recipes.json", "utf-8")
            let aob = JSON.parse(recipes);
            let newReci = JSON.parse(r);
            aob.push(newReci)
            fs.writeFile("recipes.json",JSON.stringify(aob),(err,data)=>{
                if(!err){
                    res.end("Recipe created successfully")
                }
                else{
                    res.end(err)
                }
            })
        })
}
    else if(req.url==="/recipes" && req.method==="PUT"){
        res.end("Updating the recipe")
    }
    else if(req.url==="/recipes" && req.method==="PATCH"){
        res.end("Partially updating the recipe")
    }
    else if(req.url==="/recipes" && req.method==="DELETE"){
        res.end("Deleting the recipe")
    }
    else if(parsedUrl.pathname==="/recipes" && req.method == "GET" && id !== undefined){
        //res.end("Loading a Single recipe")
        let recipes = fs.readFileSync("recipes.json","utf-8");
        let a = JSON.parse(recipes);
        let found = a.find((e)=>{
            return e.id==id
        })
        if(found){
            res.end(JSON.stringify(found))
        }
        else{
            res.end("Recipe not found")
        }
    } 
}).listen(7175)
