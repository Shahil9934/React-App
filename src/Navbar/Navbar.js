import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";


const Navbar = () => {
    const items = useSelector((state) => state.cart)

  

const totalItems = items.reduce(
  (total, item) => total + item.quantity,
  0
);
    return(
        <nav className="navbar">
           <div  className="logo">Redux Toolkit</div>
           <div className="nav-links">
             <NavLink to='/'>Home</NavLink>
              <NavLink to='/cart'>Cart</NavLink>
           </div>
            <div className="cart-info">
        🛒 Cart
        <span className="cart-count">{totalItems}</span>
      </div>
        </nav>
    )
}

export default Navbar;