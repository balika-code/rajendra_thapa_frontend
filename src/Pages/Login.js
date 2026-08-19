import {useNavigate}from "react-router-dom";
const Login=()=>{
    const navigate=useNavigate();
    return(
        <div className="flex items-center justify-center h-screen bg-gray-100">
<div className="bg-white p-8 rounded-xl shadow-lg w-96">

    <h1 className="text-3xl font-bold text-center text-blue-600">student Management system
    </h1>
    <input type="email"
    placeholder="Email"
    className="w-full mt-6 p-3 border rounded-lg"/>

    <input type="password"
placeholder="password"
className="w-full mt-6 p-3 border rounded-lg"/>

<button 
onClick={()=>navigate("/dashboard")}
 className="w-full mt-6 bg-blue-600 text-white p-3 rounded-lg">Login</button>





</div>
        </div>
       
    );
}
export default Login;