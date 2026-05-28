import React, { useEffect, useState } from "react";
import { TbFileInvoice, TbBrandWhatsapp, TbDownload } from "react-icons/tb";
import API from "../../api/axios";

const StaffBills = () => {
  const [bills, setBills]     = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBills = async () => {
      try {
        const res = await API.get("/orders/");
        setBills(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBills();
  }, []);

  
  const handleDownload = async (orderId) => {
    try {
      const res = await API.get(`/orders/${orderId}/invoice/pdf`, {
        responseType: "blob",
      });
      const url = URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
      const a   = document.createElement("a");
      a.href     = url;
      a.download = `invoice_${orderId}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      console.error("PDF error:", err);
      alert("PDF download failed.");
    }
  };

  const handleWhatsApp = (bill) => {
    const phone = bill.customer_phone?.replace(/\D/g, "");
    const msg   = encodeURIComponent(
      `Dear ${bill.customer_name},\n\nYour invoice from ElectroMart is ready.\n\nTotal: ₹${bill.total_amount.toFixed(2)}\n\nThank you for your purchase!`
    );
    window.open(phone ? `https://wa.me/91${phone}?text=${msg}` : `https://wa.me/?text=${msg}`, "_blank");
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Bills</h1>
        <p className="text-sm text-gray-500 mt-0.5">All generated invoices</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-sm text-gray-400">Loading bills...</div>
        ) : bills.length === 0 ? (
          <div className="p-10 text-center text-sm text-gray-400">No bills found.</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left">
                <th className="px-5 py-3 text-xs text-gray-400 font-medium">Invoice</th>
                <th className="px-5 py-3 text-xs text-gray-400 font-medium">Customer</th>
                <th className="px-5 py-3 text-xs text-gray-400 font-medium">Amount</th>
                <th className="px-5 py-3 text-xs text-gray-400 font-medium">Date</th>
                <th className="px-5 py-3 text-xs text-gray-400 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bills.map((b, i) => (
                <tr key={b.id} className={i !== bills.length - 1 ? "border-b border-gray-50" : ""}>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                        <TbFileInvoice size={14} />
                      </div>
                      <span className="font-medium text-gray-700">#{b.id}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <p className="font-medium text-gray-700">{b.customer_name}</p>
                    {b.customer_phone && <p className="text-xs text-gray-400">{b.customer_phone}</p>}
                  </td>
                  <td className="px-5 py-3 font-medium text-gray-700">₹{b.total_amount.toFixed(2)}</td>
                  <td className="px-5 py-3 text-gray-500 text-xs">
                    {new Date(b.created_at).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleDownload(b.id)}
                        className="flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-800 border border-indigo-200 px-2 py-1 rounded-lg transition"
                      >
                        <TbDownload size={13} /> PDF
                      </button>
                      {b.customer_phone && (
                        <button
                          onClick={() => handleWhatsApp(b)}
                          className="flex items-center gap-1 text-xs text-green-600 hover:text-green-800 border border-green-200 px-2 py-1 rounded-lg transition"
                        >
                          <TbBrandWhatsapp size={13} /> WhatsApp
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default StaffBills;