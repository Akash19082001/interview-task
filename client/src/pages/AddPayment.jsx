import { useState } from "react";
import API from "../api/axios";

export default function AddPayment({ refresh }) {
  const [form, setForm] = useState({
    amount: "",
    paymentMethod: "",
    transactionId: ""
  });

  const [loading, setLoading] = useState(false);

  const submit = async () => {
    try {
      setLoading(true);

      await API.post("/payments", form);

      alert("✅ Payment added");

      setForm({
        amount: "",
        paymentMethod: "",
        transactionId: ""
      });

      refresh(); // 🔥 reload list without refresh
    } catch {
      alert("❌ Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md mb-6">

      <h3 className="text-xl font-semibold mb-4 text-gray-700">
        Add Payment
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <input
          value={form.amount}
          placeholder="Amount"
          className="p-2 border rounded-lg focus:ring-2 focus:ring-green-400"
          onChange={(e) =>
            setForm({ ...form, amount: e.target.value })
          }
        />

        <input
          value={form.paymentMethod}
          placeholder="Method (UPI / Card)"
          className="p-2 border rounded-lg focus:ring-2 focus:ring-green-400"
          onChange={(e) =>
            setForm({ ...form, paymentMethod: e.target.value })
          }
        />

        <input
          value={form.transactionId}
          placeholder="Transaction ID"
          className="p-2 border rounded-lg focus:ring-2 focus:ring-green-400"
          onChange={(e) =>
            setForm({ ...form, transactionId: e.target.value })
          }
        />

      </div>

      <button
        onClick={submit}
        disabled={loading}
        className="mt-4 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg"
      >
        {loading ? "Adding..." : "Add Payment"}
      </button>
    </div>
  );
}