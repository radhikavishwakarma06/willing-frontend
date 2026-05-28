import React from "react";
import { TbCheck, TbDownload, TbBrandWhatsapp } from "react-icons/tb";
import API from "../../api/axios";

const InvoiceView = ({ invoice, business, onNewBill }) => {
  const gstRate = business?.gst_percentage ?? 18;

  const handleDownloadPDF = async () => {
    try {
      const res = await API.get(`/orders/${invoice.order_id}/invoice/pdf`, {
        responseType: "blob",
      });
      const url = URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
      const a   = document.createElement("a");
      a.href     = url;
      a.download = `invoice_${invoice.order_id}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      console.error("PDF error:", err);
      alert("PDF download failed.");
    }
  };

  const handleWhatsApp = () => {
    const phone = invoice.customer_phone?.replace(/\D/g, "");
    const msg   = encodeURIComponent(
      `Dear ${invoice.customer_name},\n\nYour invoice ${invoice.invoice_number} from ${business?.business_name ?? "ElectroMart"} is ready.\n\nTotal: ₹${invoice.total.toFixed(2)}\n\nThank you for your purchase!`
    );
    window.open(phone ? `https://wa.me/91${phone}?text=${msg}` : `https://wa.me/?text=${msg}`, "_blank");
  };

  return (
    <div>
      {/* Success Banner */}
      <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
            <TbCheck size={20} className="text-green-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-green-800">Invoice generated successfully!</p>
            <p className="text-xs text-green-600 mt-0.5">Order #{invoice.order_id} — {invoice.date}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadPDF}
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium px-3 py-2 rounded-lg transition"
          >
            <TbDownload size={14} /> Download PDF
          </button>
          <button
            onClick={handleWhatsApp}
            className="flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-medium px-3 py-2 rounded-lg transition"
          >
            <TbBrandWhatsapp size={14} /> WhatsApp
          </button>
          <button
            onClick={onNewBill}
            className="flex items-center gap-1.5 border border-gray-200 text-gray-600 text-xs font-medium px-3 py-2 rounded-lg hover:bg-gray-50 transition"
          >
            New Bill
          </button>
        </div>
      </div>

      {/* Invoice Card */}
      <div className="bg-white rounded-2xl border border-gray-100 p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">Invoice</h1>
            <p className="text-sm text-gray-500 mt-1">{invoice.invoice_number}</p>
          </div>
          <div className="text-right">
            <span className="text-xs px-3 py-1 rounded-full bg-green-50 text-green-700 font-medium">Paid</span>
            <p className="text-sm text-gray-500 mt-2">{invoice.date}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-100">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Billed to</p>
            <p className="text-sm font-medium text-gray-800">{invoice.customer_name}</p>
            {invoice.customer_phone && <p className="text-sm text-gray-500">{invoice.customer_phone}</p>}
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Order ID</p>
            <p className="text-sm font-medium text-gray-800">#{invoice.order_id}</p>
          </div>
        </div>

        <table className="w-full text-sm mb-6">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left pb-3 text-xs text-gray-400 font-medium">Item</th>
              <th className="text-center pb-3 text-xs text-gray-400 font-medium">Qty</th>
              <th className="text-right pb-3 text-xs text-gray-400 font-medium">Price</th>
              <th className="text-right pb-3 text-xs text-gray-400 font-medium">Total</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map(item => (
              <tr key={item.id} className="border-b border-gray-50">
                <td className="py-3 text-gray-800">{item.name}</td>
                <td className="py-3 text-center text-gray-500">{item.qty}</td>
                <td className="py-3 text-right text-gray-500">₹{item.price.toFixed(2)}</td>
                <td className="py-3 text-right font-medium text-gray-800">₹{(item.price * item.qty).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end">
          <div className="w-64 space-y-2">
            <div className="flex justify-between text-sm text-gray-500">
              <span>Subtotal</span><span>₹{invoice.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-500">
              <span>GST ({gstRate}%)</span><span>₹{invoice.gstAmt.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base font-semibold text-gray-800 border-t border-gray-200 pt-3">
              <span>Total</span><span>₹{invoice.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-400">Thank you for your purchase!</p>
        </div>
      </div>
    </div>
  );
};

export default InvoiceView;