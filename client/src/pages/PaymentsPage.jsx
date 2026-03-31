import { useEffect, useState } from "react";
import API from "../api/axios";

export default function PaymentsPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const res = await API.get("/payments");
      setData(res.data);
    } catch (err) {
      alert("Failed to load payments");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <h2 className="text-3xl font-bold text-gray-700 mb-6">
        💰 Payments
      </h2>

      {/* Card */}
      <div className="bg-white rounded-2xl shadow-lg p-6">

        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : data.length === 0 ? (
          <p className="text-center text-gray-500">
            No payments found
          </p>
        ) : (

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">

              {/* Table Header */}
              <thead>
                <tr className="bg-blue-500 text-white text-left">
                  <th className="p-3">User</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Method</th>
                  <th className="p-3">Transaction ID</th>
                  <th className="p-3">Date</th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody>
                {data.map((p, i) => (
                  <tr
                    key={i}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="p-3 font-medium text-gray-700">
                      {p.user[0]?.name || "N/A"}
                    </td>

                    <td className="p-3 text-green-600 font-semibold">
                      ₹{p.amount}
                    </td>

                    <td className="p-3">
                      <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">
                        {p.paymentMethod}
                      </span>
                    </td>

                    <td className="p-3 text-gray-600">
                      {p.transactionId || "-"}
                    </td>

                    <td className="p-3 text-gray-500 text-sm">
                      {new Date(p.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </div>
    </div>
  );
}