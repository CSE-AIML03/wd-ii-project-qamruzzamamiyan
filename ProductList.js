import React from "react";
import Product from "./Product";

function ProductList({products,addToCart}){

return(

<div className="products">

{

products.map(item=>(

<Product

key={item.id}
item={item}
addToCart={addToCart}

/>

))

}

</div>

);

}

export default ProductList;