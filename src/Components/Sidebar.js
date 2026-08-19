import {Link } from "react-router-dom";


import {
  LayoutDashboard,
 Users,
  GraduationCap,
  BookOpen,
  CalendarCheck,
  CreditCard,
  BarChart3,
  Settings,
  
} from "lucide-react";
const menu=[
    {name:"Dashboard",icon:LayoutDashboard},
    {name:"Students",icon:Users},
  {name:"Teachers",icon:GraduationCap},
  {name:"Courses",icon:BookOpen},
{name:"Attendance",icon:CalendarCheck},
{name:"Fee",icon:CreditCard},
{name:"Reports",icon:BarChart3},
    {name:"Settings",icon:Settings},
    
    
]; 
const Sidebar=()=>{
    return(<div className="w-64 h-screen bg-blue-700 text-white fixed">
<h1 className="text-2xl font-bold p-6">SMS</h1>
<ul className="space-y-2 px-4">
{menu.map((item,index)=>(
    <Link 
    key={index}
   
    to={`/${item.name.toLowerCase()}`
  
}
   
    className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-600 cursor-pointer"
    >
        <item.icon className="w-5 h-5" />
        <span>{item.name}</span>
    </Link>
))}

</ul>





    </div>)
}
export default Sidebar;