const Teachers=()=> {

  const teachers = [
    {
      id: 1,
      name: "Bygan Bohora",
      subject: "Boteny",
    },
    {
      id: 2,
      name: "Sita Thapa",
      subject: "Math",
    },
    {
      id: 3,
      name: "Mahendra karki",
      subject: "English",
    },
    {
      id:4,
      name:"Sushil K.C",
      subject:"Computer Application",
    },
    {
      id:5,
      name:"Ujjwal Adhikari",
      subject:"Web Technology",
    },
    {
      id:6,
      name:"Umesh Roka Magar",
      subject:"Lab Assistant",


    }

  ];

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">
        Teacher Management
      </h1>

      <button className="bg-blue-600 text-white px-4 py-2 rounded mb-4">
        Add Teachers
      </button>

      <table className="w-full border">

        <thead className="bg-blue-600 text-white">

          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Subject</th>
          </tr>

        </thead>

       <tbody>
  {teachers.map((teacher) => (
    <tr key={teacher.id}>
      <td className="border p-2">{teacher.id}</td>
      <td className="border p-2">{teacher.name}</td>
      <td className="border p-2">{teacher.subject}</td>
    </tr>
  ))}
</tbody>

      </table>

    </div>
  );
}

export default Teachers;