import React from "react";

function Product({item,addToCart}){

return(

<div className="product">

<img src={item.image} alt={item.title}/>

<h3>{item.title}</h3>

<h2>${item.price}</h2>

<button onClick={()=>addToCart()}>
Add To Cart
</button>

</div>

);

}

export default Product;