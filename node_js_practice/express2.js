const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());

//Schema for friends
let friendSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Please enter your friend's name"],
        minlength:[3,"Name must be atleast 3 char"]
    },
    age:{
        type:Number,
        required:[true,"Please enter your friend's age"],
        min:[18,"Age must be 18 or above"]
    },
    email:{
        type:String,
        required:[true,"Please enter your friend's email"],
        unique:[true,"Email is already registered"]
    },
    city:{
        type:String,
        required:[true,"Please enter your city"]
    }
},{timestamps:true})

let friendModel = mongoose.model("friends",friendSchema)

app.post("/friends",(req,res)=>{
    let userData = req.body;
    friendModel.create(userData)
    .then(()=>{
        res.send("Friend data stored")
    })
    .catch((err)=>{
        console.log(err)
    })
})

app.get("/friends",(req,res)=>{
    friendModel.find()
    .then((data)=>{
        res.send(data)
    })
    .catch((err)=>{
        console.log(err)
    })
})

app.get("/friends/:id",(req,res)=>{
    let userId = req.params.id
    friendModel.findOne({_id:userId})
    .then((data)=>{
        res.send(data)
    })
    .catch((err)=>{
        console.log(err)
    })
})

app.put("/friends/:id",(req,res)=>{
    let userData = req.body;
    let userId = req.params.id;
    friendModel.findByIdAndUpdate(userId,userData)
    .then(()=>{
        res.send("Friend data updated")
    })
    .catch((err)=>{
        console.log(err)
    })
})

app.patch("/friends/:id",(req,res)=>{
    let userData = req.body;
    let userId = req.params.id;
    friendModel.findByIdAndUpdate(userId,userData)
    .then(()=>{
        res.send("Friend data updated")
    })
    .catch((err)=>{
        console.log(err)
    })
})

app.delete("/friends/:id",(req,res)=>{
    let userId = req.params.id;
    friendModel.findByIdAndDelete({_id:userId})
    .then(()=>{
        res.send("Friend data deleted")
    })
    .catch((err)=>{
        console.log(err)
    })
})

mongoose.connect("mongodb://localhost:27017/db")
.then(()=>{
    console.log("Mongodb is connected")
})
.catch((err)=>{
    console.log(err)
})
app.listen(2126,()=>{
    console.log("Server is running on port 2126")
})