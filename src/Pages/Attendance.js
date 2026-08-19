const Attendance=()=> {

  const attendance = [
    {
      id: 1,
      name: "Anjana Thapa",
      status: "Present",
    },
    {
      id: 2,
      name: "Rajendra thapa",
      status: "Absent",
    },
    {
      id: 3,
      name: "Rajendra B.k",
      status: "Present",
    },
    {
      id: 4,
      name: "Manisha lamichane",
      status: "Present",
    },
    {
      id:5,
      name:"Susmita Sunar",
      status:"Present",
    },
    {
      id:6,
      name:"Krishna Roka",
      status:"Absent",
    },
    { 
      id:7,
      name:"Anita Magar",
      status:"Present",
    },
    {
      id:8,
      name:"Janaki Budha magar",
      status:"Present",
    },
    
    {
      id:9,
      name:"Durga Mahara",
      status:"Absent",
    },
    {
      id:10,
      name:"Ajay Budha magar",
      status:"Present"
    }
  ];

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">
        Attendance
      </h1>

      <table className="w-full border">

        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Student Name</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>

        <tbody>

          {attendance.map((student) => (
            <tr key={student.id}>
              <td className="border p-2">{student.id}</td>
              <td className="border p-2">{student.name}</td>
              <td className="border p-2">{student.status}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Attendance;