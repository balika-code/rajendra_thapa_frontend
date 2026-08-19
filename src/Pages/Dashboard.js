import Sidebar from "../Components/Sidebar";
import Navbar from "../Components/Navbar";
const Dashboard=()=>{
    const cards=[{
        title:"students", value:350},
        {title:"Teachers",value:28},
        {title:"Courses",value:15},
        {title:"Attendance",value:"90%"},
    
    
    
    
    ];
    return(
        <div className="flex">
<Sidebar/>
<div className="ml-64 flex-1 w-full bg-gray-100 min-h-screen"><Navbar/>
<div className="p-6">
<div className="grid grid-cols-4 gap-5">
{cards.map((card,index)=>(
    <div
    key={index}
    className="bg-white rounded-xl shadow p-6">
        <h3 className="text-gray-500 ">{card.title}</h3>
        <p className="text-3xl font-bold mt-2">{card.value}</p>
    </div>
))}


</div>
<div className="bg-white mt-8 rounded-xl shadow p-6">
    <h2 className="text-xl font-bold mb-4">Recent Students</h2>
    < table className="w-full">
    <thead>
<tr className="text-left border-b">
    <th className="py-1">S.N.</th>
    <th className="py-1">Student Id</th>
    <th className="py-2">Name</th>
    <th className="py-2">Gender</th>
    <th>Courses</th>
    <th>Semester</th>
    <th>Phone</th>
    <th>status</th>

</tr>


    </thead>
    <tbody>

<tr className="border-b">
    <td className="py-1">1</td>
    <td className="py-1">STU001</td>
<td className="py-3">Anjana thapa</td>
<td className="py-3">Female</td>
<td >DIT</td>
<td>6th</td>
<td>9845330924</td>
<td className=" text-green-500 ">Active</td>
</tr>

<tr className="border-b">
 <td className="py-1">2</td>
<td className="py-1">STU002</td>
<td className="py-3">Manisha lamichane</td>
<td className="py-3">Female</td>
<td >DIT</td>
<td>6th</td>
<td>9843567890</td>
<td className=" text-green-500 ">Active</td>
</tr>

<tr className="border-b">
<td className="py-1">3</td>
<td className="py-1">STU003</td>
<td className="py-3">Rajendra B.k</td>
<td className="py-3">Male</td>
<td >DIT</td>
<td>6th</td>
<td>9898654300</td>
<td className=" text-green-500">Inactive</td>
</tr>

<tr className="border-b">
<td className="py-1">4</td>
<td className="py-1">STU004</td>
<td className="py-3">Ajay Budha Magar</td>
<td className="py-3">Male</td>
<td>DIT</td>
<td>6th</td>
<td>9865876432</td>
<td className="text-green-500">Active</td>
</tr>

<tr className="border-b">
     <td className="py-1">5</td>
    <td className="py-1">STU005</td>
    <td className="py-3">Krishna Roka</td>
    <td className="py-3">Female</td>
    <td>DIT</td>
    <td>6th</td>
    <td>9532654787</td>
    <td className="text-green-500">Inactive</td>
</tr>





    </tbody>
    </table>
</div>
</div>
</div>


        </div>
    )
}
export default Dashboard;