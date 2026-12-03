const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
//creating a server
const app = express();

app.use(express.json());
//Schema for plants
let plantSchema =  mongoose.Schema({
    name:{
        type:String,
        required:[true,"Please give the name of the plant"],
        minlength:[5,"Please make it 5 char"]
    },
    type:{
        type:String,
        enum:["Indoor","Outdoor"],
        required:[true,"Please give he type of the plant"]
    },
    soilType:{
        type:String,
        enum:["red soil","black soil","alluvial"],
        required:[true,"Please mention the soil type"]
    },
    plantCategory:{
        type:String,
        enum:["Flower","Vegetables","Fruits","Insectivorous","Herbs"],
        required:[true,"Please mention the plant category"]
    }
},{timestamps:true})


//Schema for users
let userSchema = mongoose.Schema({
    name :{
        type:String,
        required:[true,"Please enter your name"],
        minlength:[3,"Please make it atleast 3 char"]
    },
    age:{
        type:Number,
        required:[true,"Please enter your age"],
        min:[18,"Age must be 18 or above"]
    },
    email:{
        type:String,
        required:[true,"Please enter your email"],
        unique:[true,"email is already registered"]
    },
    password:{
        type:String,
        required:[true,"Please enter your password"],
        minlength:[8,"Password must be 8 char long"]
    },
     gender:{
        type:String,
        enum:["Male","Female","Other"],
        required:[true,"Please select your gender"]
    },
     phone:{
        type:String,
        required:[true,"Please enter your phone number"],
        minlength:[10,"Phone number must contain 10 digits"],
        maxlength:[10,"Phone number must contain 10 digits"]
    }
},{timestamps:true})

//Model creation
let plantModel = mongoose.model("plants",plantSchema)
let userModel = mongoose.model("users",userSchema)

//API
app.post("/plants",(req,res)=>{
    //res.send("testing Post")
    let userData = req.body;
    plantModel.create(userData)
    .then(()=>{
        res.send("Plant data stored")
    })
    .catch((err)=>{
        console.log(err)
    })
})

app.get("/plants",(req,res)=>{
    plantModel.find()
    .then((data)=>{
        res.send(data)
    })
    .catch((err)=>{
        console.log(err)
    })
})

//getting a specific plant

app.get("/plants/:id",(req,res)=>{
    let userId = req.params.id
    plantModel.findOne({_id:userId})
    .then((data)=>{
        res.send(data)
    })
    .catch((err)=>{
        console.log(err)
    })
})

//patch

app.patch("/plants/:id",(req,res)=>{
    let userData = req.body;
    let userId = req.params.id;
    plantModel.findByIdAndUpdate(userId,userData)
    .then(()=>{
        res.send("Plant data updated")
    })
    .catch((err)=>{
        console.log(err)
    })
})

//delete
app.delete("/plants/:id",(req,res)=>{
    let userId = req.params.id;
    plantModel.findByIdAndDelete({_id:userId})
    .then(()=>{
        res.send("Plant data deleted")
    })
    .catch((err)=>{
        console.log(err)
    })
})

//post method for user
app.post("/register",(req,res)=>{
    let userData = req.body;
    bcrypt.hash(userData.password,10,(err,hashP)=>{
        if(!err){
            userData.password = hashP;
            userModel.create(userData)
            .then(()=>{
                res.send("User registered successfully")
            })
            .catch((err)=>{
                console.log(err)
            })
        }
        else{
            console.log(err)
}
    })
})


mongoose.connect("mongodb://localhost:27017/mydb")
.then(()=>{
    console.log("Mongodb is connected")
})
.catch((err)=>{
    console.log(err)
})
app.listen(2621,()=>{
    console.log("Server is running on port 2621")
})