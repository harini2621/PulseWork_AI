
import { useEffect, useState } from "react"
import Home from "./components/Home";
import Header from "./components/Header";
import './App.css'
import Products from "./components/Products";
import Recipes from "./components/Recipes";
import Register from "./components/Register";
import{BrowserRouter,Routes,Route} from "react-router-dom"
function App(){
return(
    <>
    <BrowserRouter>
    <Routes>
         <Route path='/' element={<Home/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/recipes' element={<Recipes/>}/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/register' element={<Register/>}/>
    </Routes>
    </BrowserRouter>
    </>
)
}
export default App;