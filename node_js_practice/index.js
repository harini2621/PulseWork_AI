//const fs = require('fs');

//Sync Manner(read)
//let data = fs.readFileSync("Movies.txt","utf-8")
//console.log(data)

//Async Manner(read)
//fs.readFile("Movies.txt", "ascii",(data,err)=>{
  //      console.log(data)
    //    console.log(err)
//})

//Sync Manner(update)
//let update = fs.writeFileSync("Movies.txt","Leo")
//console.log(update)

//Asyn Manner(update) but write overwrites the entire file
//fs.writeFile("Movies.txt","Ghilli",(data,err)=>{
//  console.log(data)
//  console.log(err)
//})

//If we need to add content without overwriting use append Sync
//let upd = fs.appendFileSync("Movies.txt", "\nKaithi");
//console.log(upd)

//Async
//fs.appendFile("Movies.txt","\nFriends",(data,err)=>{
//console.log(data)
//console.log(err)
//})

//To delete sync
//let del=fs.unlinkSync("Movies.txt")
//console.log(del)

//let update = fs.writeFileSync("Movies.txt","Leo")
//console.log(update)




//const os = require('os')
//console.log(os.platform())  to get a platform of a device
//console.log(os.freemem())  //free memory available in our device in kilobytes
//console.log(os.hostname())   // to check for the host name
//console.log(os.tmpdir())      
//console.log(os.networkInterfaces())

let a = [66,33,44,55,44,987,44]
//console.log(a)
// let b = a.find((e)=>{
//  return e == 44;      //gives only one time if the element was found at first and wont check for other elements
//})
//console.log(b)

//let b = a.filter((e)=>{
//  return e == 44;     //gives all the elements matching the given value
//})
//console.log(b)

//a.pop()   //to remove the element at last
//console.log(a)

//a.shift()  //to remove elemnent at first
//console.log(a)

//a.push(21)  //to add the element at the last
//console.log(a)

//a.unshift(26) //to add the element in the first
//console.log(a)

a.splice(2,0,18,19,20)
console.log(a)
















