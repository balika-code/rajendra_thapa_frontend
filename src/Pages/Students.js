import React,{useState} from "react";

const faculties = [
  {
    name: "Diploma in Information Technology",
    students : [
      {
        id: "DIT001",
        name: "Anjana Thapa",
        semester: "6th Semester",
      },
      {
        id: "DIT002",
        name: "Manisha Lamichhane",
        semester: "6th Semester",
      },
      {
        id: "DIT003",
        name: "Rajendra B.K.",
        semester: "4th Semester",
      },
    ],
  },

  {
    name: " Diploma in Animal Science",
    students: [
      {
        id: "Diploma in Animal Science001",
        name: "Kumari Budha Magar",
        semester: "6th Semester",
      },
      {
        id: "Diploma in Animal Science002",
        name: "Anita Lamichhane",
        semester: "6th Semester",
      },
      {
        id: "Diploma in Animal Science003",
        name: "Bhumika Mahara",
        semester: "4th Semester",
      },
    ],
  },

  {
    name: "Diploma in Plant Science/Agriculture",
    students: [
      {
        id: "Diploma in Plant Science001",
        name: "Kamal Giri",
        semester: "6th Semester",
      },
      {
        id: "Diploma in Plant Science002",
        name: "Subidha Magar",
        semester: "6th Semester",
      },
      {
        id: "Diploma in Plant Science003",
        name: "Rima Acharya",
        semester: "4th Semester",
      },
    ],
  },

  {
    name: "Pre-Diploma in Information Technology",
    students: [
      {
        id: "Pre-Diploma in Information Technology001",
        name: "Usha Roka Magar",
        semester: "Pratical",
      },
      {
        id: "Pre-Diploma in Information Technology002",
        name: "Nabina Khadka",
        semester: "Pratical",
      },
      {
        id: "Pre-Diploma in Information Technology003",
        name: "Ram Mahara",
        semester: "Pratical",
      },
    ],
  },
];

const Students=()=> {
  const [selectedFaculty,setSelectedFaculty]= useState(null);
  if(selectedFaculty){
    return (
      <div className="p-6">

        <button
          onClick={() => setSelectedFaculty(null)}
          className="text-blue-600 mb-5"
        >
          ← Back to Faculties
        </button>

        <h1 className="text-3xl font-bold mb-2">
          {selectedFaculty.name} Students
        </h1>

        <p className="text-gray-500 mb-6">
          Total Students: {selectedFaculty.students.length}
        </p>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">

          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-3 text-left">Student ID</th>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Semester</th>
                <th className="p-3 text-left">status</th>
              </tr>
            </thead>

            <tbody>
              {selectedFaculty.students.map((student) => (
                <tr key={student.id} className="border-b">

                  <td className="p-3">
                    {student.id}
                  </td>

                  <td className="p-3 font-medium">
                    {student.name}
                  </td>

                  <td className="p-3">
                    {student.semester}
                  </td>

                  <td className="p-3">
                    <button className="bg-blue-100 text-blue-600 px-3 py-2 rounded-lg">
                      Active
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

        </div>

      </div>
    );
  }

  
  
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-2">
        Students
      </h1>

      <p className="text-gray-500 mb-6">
        Choose a faculty to view students
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {faculties.map((faculty) => (
          <div
            key={faculty.name}
            className="bg-white p-6 rounded-xl shadow-md"
          >
            <div className="text-4xl mb-4">
              🎓
            </div>

            <h2 className="text-xl font-bold">
              {faculty.name}
            </h2>

            <p className="text-gray-500 mt-2">
              Students 
            </p>

            <button
  onClick={() => setSelectedFaculty(faculty)}
  className="mt-5 w-full bg-blue-600 text-white py-2 rounded-lg">
  View Student Detail
</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Students;