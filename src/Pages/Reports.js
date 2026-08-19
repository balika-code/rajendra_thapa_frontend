const Reports=()=> {

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-5">
        Reports
      </h1>

      <div className="grid grid-cols-2 gap-4">

        <div className="bg-blue-500 text-white p-5 rounded">
          <h2>Total Students</h2>
          <h1 className="text-3xl font-bold">350</h1>
        </div>

        <div className="bg-green-500 text-white p-5 rounded">
          <h2>Total Teachers</h2>
          <h1 className="text-3xl font-bold">25</h1>
        </div>

        <div className="bg-yellow-500 text-white p-5 rounded">
          <h2>Total Courses</h2>
          <h1 className="text-3xl font-bold">12</h1>
        </div>

        <div className="bg-red-500 text-white p-5 rounded">
          <h2>Fees Collected</h2>
          <h1 className="text-3xl font-bold">
            Rs. 10,00,000
          </h1>
        </div>

      </div>

    </div>
  );
}

export default Reports;