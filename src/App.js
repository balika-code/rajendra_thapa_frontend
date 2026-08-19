import {BrowserRouter,Routes,Route}from "react-router-dom";
import Navbar from "./Components/Navbar";
import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";
import Students from "./Pages/Students";
import AddStudent from "./Pages/Addstudent";
import Profile from "./Pages/Profile";
import Teachers from "./Pages/Teachers";
import Settings from "./Pages/Settings";
import Reports from "./Pages/Reports";
import Fee from "./Pages/Fee";
import Attendance from "./Pages/Attendance";
import Courses from "./Pages/Courses";

const App=()=>{
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/students" element={<Students/>}/>
        <Route path="/add-student" element={<AddStudent/>}/>
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/teachers" element={<Teachers/>}/>
        <Route path="/settings" element={<Settings/>}/>
        <Route path="/reports" element={<Reports/>}/>
        <Route path="/fee" element={<Fee/>}/>
        <Route path="/attendance" element={<Attendance/>}/>
        <Route path="/courses" element={<Courses/>}/>
       </Routes>
    </BrowserRouter>
  );
}
export default App;