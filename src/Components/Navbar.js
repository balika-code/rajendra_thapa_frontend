import {Link } from "react-router-dom";

const Navbar =()=>{

    return(<div className="bg-white shadow p-4 flex justify-between items-center ">
<h2 className="text-2xl font-bold">Welcome To Dashboard</h2>
<div className="flex items-center gap-4">
<input 
placeholder="search..."
className="border rounded-lg px-3 py-2 w-64"/>
<Link to="/profile">
  <img
    src="https://th.bing.com/th/id/OIP.jyIB7L9Mtaf6dS8JuwEyOAHaHa?w=189&h=189&c=7&r=0&o=7&pid=1.7&rm=3"
    alt="Profile"
    className="w-10 h-10 rounded-full cursor-pointer"
  />
</Link>


<button className="bg-red-500 text-white px-3 py-2 rounded">
  Logout
</button>

</div>





    </div>)
}
export default Navbar;