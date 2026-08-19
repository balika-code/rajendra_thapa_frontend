const Settings=()=> {
  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">
        Settings
      </h1>

      <div className="bg-white p-5 rounded shadow w-96">

        <label className="block mb-2">
          College Name
        </label>

        <input
          type="text"
          placeholder="ABC College"
          className="border w-full p-2 mb-4"
        />

        <label className="block mb-2">
          Email
        </label>

        <input
          type="email"
          placeholder="college@gmail.com"
          className="border w-full p-2 mb-4"
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Save
        </button>

      </div>

    </div>
  );
}

export default Settings