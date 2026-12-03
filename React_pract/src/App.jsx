import Home from "./components/Home";
import Header from "./components/Header";
import Quotes from "./components/Quotes";
import Posts from "./components/Posts";
import Carts from "./components/Carts";
import {BrowserRouter,Routes,Route} from "react-router-dom"
import './index.css'

function App(){
return(
    <>
    <BrowserRouter>
    <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/quotes' element={<Quotes/>}/>
        <Route path='/posts' element={<Posts/>}/>
        <Route path='/carts' element={<Carts/>}/>
    </Routes>
    </BrowserRouter>
    </>
)
}

export default App;
