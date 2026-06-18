import React from "react";

function Navbar({cart}){

return(

<div className="navbar">

<h2>amazon</h2>

<input
type="text"
placeholder="Search Amazon"
/>

<div className="cart">

🛒 {cart}

</div>

</div>

);

}

export default Navbar;