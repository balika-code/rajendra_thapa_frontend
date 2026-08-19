import { useState } from "react";

const Addstudent=()=> {
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [course, setCourse] = useState("");

  function saveStudent(e) {
    e.preventDefault();

    alert(
      "Student Added\n\n" +
      "Name: " + name +
      "\nRoll: " + roll +
      "\nCourse: " + course
    );

    setName("");
    setRoll("");
    setCourse("");
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Add Student
      </h1>

      <form onSubmit={saveStudent} className="space-y-4">

        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 w-full"
        />

        <input
          type="text"
          placeholder="Roll Number"
          value={roll}
          onChange={(e) => setRoll(e.target.value)}
          className="border p-2 w-full"
        />

        <input
          type="text"
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          className="border p-2 w-full"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save Student
        </button>

      </form>
    </div>
  );
}

export default Addstudent;