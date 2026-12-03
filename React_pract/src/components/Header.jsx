import { Link } from "react-router-dom";
function Header(){
    return(
        <>
        <header>
        <ul>
        <Link to="/home"><li>Home</li></Link>
        <Link to="/quotes"><li>Quotes</li></Link>
        <Link to="/posts"><li>Posts</li></Link>
        <Link to="/carts"><li>Carts</li></Link>
        </ul>
        </header>
        </>
    )
}
export default Header;
