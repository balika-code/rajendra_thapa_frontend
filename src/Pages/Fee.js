const Fee=()=> {

  const fee = [
    {
      id: 1,
      name: "Rajendra Thapa",
      amount: "Rs. 20,000",
      status: "Paid",
    },
    {
      id: 2,
      name: "Anjana Thapa",
      amount: "Rs. 20,000",
      status: "paid",
    },
    {
      id: 3,
      name: "Rajendra B.k",
      amount: "Rs. 20,000",
      status: "Paid",
    },
    {
id:4,
name: "Manisha Lamichane",
amount:"Rs. 20,000",
status:"paid",
 },
 {
  id:5,
  name:"Krishna Roka",
  amount:"Rs.20,000",
  status:"paid",
 },
  ];

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">
        Fee Management
      </h1>

      <table className="w-full border">

        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Student Name</th>
            <th className="border p-2">Fee Amount</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>

        <tbody>

          {fee.map((fee) => (
            <tr key={fee.id}>
              <td className="border p-2">{fee.id}</td>
              <td className="border p-2">{fee.name}</td>
              <td className="border p-2">{fee.amount}</td>
              <td className="border p-2">{fee.status}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Fee;