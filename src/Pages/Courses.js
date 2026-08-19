const Courses=()=> {

  const courses = [
    {
      id: 1,
      name: "Diploma in Information Technology",
      duration: "3 Years",
    },
    {
      id: 2,
      name: "Diploma in Animal Science",
      duration: "3 Years",
    },
    {
      id: 3,
      name: "Diploma in Plant Science",
      duration: "3 Years",
    },
    {
      id:4,
      name:"Pre-Diploma in Information Technology",
      duration:"24 Months"
    }
  ];

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">
        Course Management
      </h1>

      <button className="bg-blue-600 text-white px-4 py-2 rounded mb-4">
        Add Course
      </button>

      <table className="w-full border">

        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Course Name</th>
            <th className="border p-2">Duration</th>
          </tr>
        </thead>

        <tbody>

          {courses.map((course) => (
            <tr key={course.id}>
              <td className="border p-2">{course.id}</td>
              <td className="border p-2">{course.name}</td>
              <td className="border p-2">{course.duration}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Courses;