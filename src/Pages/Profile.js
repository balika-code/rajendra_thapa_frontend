import { Link } from "react-router-dom";

const Profile=()=> {
  return (
    <div className="p-6">
      <div className="bg-white shadow rounded-lg p-6 max-w-md">

    

        <h2 className="text-2xl text-center font-bold mt-3">
       Anjana Thapa
        </h2>

        <p className="text-center text-gray-500">
          Diploma in IT
        </p>

        <hr className="my-4" />

        <p><b>Roll:</b> IT001</p>
        <p><b>Email:</b> anjana@gmail.com</p>
        <p><b>Phone:</b> 9800000000</p>
        <p><b>Status:</b> Active</p>

        <button className="bg-blue-600 text-white px-4 py-2 rounded mt-4">
          Edit Profile
        </button>
        <Link to="/profile">
  <button className="bg-blue-600 text-white px-4 py-2 rounded">
    Profile
  </button>
</Link>

      </div>
    </div>
  );
}
export default Profile;