import React,{useState} from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import products from "./data";

function App(){

const [cart,setCart]=useState(0);

const addToCart=()=>{

setCart(cart+1);

}

return(

<div>

<Navbar cart={cart}/>

<Hero/>

<ProductList

products={products}
addToCart={addToCart}

/>

<Footer/>

</div>

);

}

export default App;