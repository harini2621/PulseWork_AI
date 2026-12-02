
const express = require('express');
const mongoose = require('mongoose')
//Creating server in Express
const app = express();

app.use(express.json());

let productSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Please give the name for product"],
        min:[2,"Please make it 2 char"]
    },
    price:{
        type:Number,
        required:[true,"Please give the price of the product"],
        min:[100,"Minimum price should be Hundred"],
        max:[300000,"Maximum price cannot be more than 300000"]
    },
    quantity:{
        type:Number,
        required:[true,"Please give the quantity of the product"],
        min:[10,"Minimum quantity should be ten"],
        max:[1000,"Maximum quantity cannot be more than 1000"]
    },
    category:{
        type:String,
        enum:["Clothing","Household","Electronics"],
        required:[true,"Please give the category of the product"]
    }
})

//Recipe Schema
let recipeSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Please give the name for recipe"],
        min:[2,"Please make it 2 char"]
    },
    ingredients:{
        type:[String],
        required:[true,"Please give the ingredients"]
    },
    cookingTime:{
        type:Number,
        required:[true,"Please give the cooking time"],
        min:[5,"Minimum cooking time should be five"]
    },
    category:{
        type:String,
        enum:["Veg","Non-Veg"],
        required:[true,"Please give the category of the recipe"]
    }
})

//Model Creation (or) Collection creation in mongoose
let productModel = mongoose.model("products",productSchema)
let recipeModel = mongoose.model("recipes",recipeSchema)

//get all products
app.get("/products",(req,res)=>{
    //res.send("Loading all Products")
    productModel.find()
    .then((data)=>{
        res.send(data)
    })
    .catch((err)=>{
        console.log(err)
    })
})

//create new products
app.post("/products",(req,res)=>{
    let body = req.body;
    productModel.create(body)
    .then(()=>{
        res.send({message:"Product added successfully"})
    })
    .catch((err)=>{
        console.log(err)
    })
})

app.put("/products",(req,res)=>{
    res.end("Updating the product")
})

app.patch("/products",(req,res)=>{
    res.end("Partially updating the product")
})

app.delete("/products",(req,res)=>{
    res.end("Deleting the product")
})


//get all recipes
app.get("/recipes",(req,res)=>{
    //res.send("Loading all Recipes")
    recipeModel.find()
    .then((data)=>{
        res.send(data)
    })
    .catch((err)=>{
        console.log(err)
    })
})

//create new recipes
app.post("/recipes",(req,res)=>{
    let body = req.body;
    recipeModel.create(body)
    .then(()=>{
        res.send({message:"Recipe added successfully"})
    })
    .catch((err)=>{
        console.log(err)
    })
})

app.put("/recipes",(req,res)=>{
    res.end("Updating the recipe")
})

app.patch("/recipes",(req,res)=>{
    res.end("Partially updating the recipe")
})

app.delete("/recipes",(req,res)=>{
    res.end("Deleting the recipe")
})

//Connecting MongoDB
mongoose.connect("mongodb://localhost:27017/shopcart")
.then(()=>{
    console.log("Connected to MongoDB")
})
.catch((err)=>{
    console.log(err)
})

//Connecting to port number
app.listen(7175,()=>{
    console.log("Server is Running on Port 7175")
})
