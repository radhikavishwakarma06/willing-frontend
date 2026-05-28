import React, { useState, useEffect } from "react";
import {
  TbFileInvoice, TbPackage, TbChevronDown, TbChevronUp,
  TbShoppingBag, TbCalendar, TbReceipt, TbCircleCheck
} from "react-icons/tb";
import API from "../../api/axios";

const statusColor = (status) => {
  const s = (status || "").toLowerCase();
  if (s === "completed" || s === "paid") return { bg: "#f0fdf4", color: "#16a34a", border: "#bbf7d0" };
  if (s === "pending") return { bg: "#fffbeb", color: "#d97706", border: "#fde68a" };
  if (s === "cancelled") return { bg: "#fef2f2", color: "#dc2626", border: "#fecaca" };
  return { bg: "#f8fafc", color: "#64748b", border: "#e2e8f0" };
};

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
  });

const CustomerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    API.get("/orders/")
      .then(res => setOrders(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const toggle = (id) => setExpanded(prev => prev === id ? null : id);

  const printInvoice = (order) => {
    const customer = JSON.parse(localStorage.getItem("customer") || "{}");
    const subtotal = order.items?.reduce((s, i) => s + i.unit_price * i.quantity, 0) || 0;
    const tax = subtotal * 0.18;
    const total = subtotal + tax;
    const invoiceNumber = `INV-${order.created_at?.slice(0, 10).replace(/-/g, "") || "00000000"}-${String(order.id).padStart(4, "0")}`;

    const win = window.open("", "_blank");
    win.document.write(`
      <html><head><title>Invoice ${invoiceNumber}</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Arial, sans-serif; padding: 48px; color: #111; font-size: 14px; }
        .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 32px; }
        .invoice-title { font-size: 28px; font-weight: 700; margin-bottom: 4px; }
        .invoice-num { color: #666; font-size: 13px; }
        .badge { background: #f0fdf4; color: #16a34a; border: 1px solid #bbf7d0; padding: 4px 12px; border-radius: 20px; font-size: 12px; display: inline-block; }
        .date { color: #666; font-size: 13px; margin-top: 8px; }
        .billing { display: flex; justify-content: space-between; margin-bottom: 32px; padding-bottom: 24px; border-bottom: 1px solid #eee; }
        .label { font-size: 11px; color: #999; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 6px; }
        .name { font-weight: 600; font-size: 15px; margin-bottom: 2px; }
        .email { color: #666; font-size: 13px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
        th { text-align: left; border-bottom: 2px solid #111; padding: 10px 0; font-size: 12px; color: #666; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }
        th.right { text-align: right; }
        td { padding: 12px 0; font-size: 13px; border-bottom: 1px solid #f0f0f0; }
        td.right { text-align: right; }
        .totals { display: flex; justify-content: flex-end; }
        .totals-inner { min-width: 240px; }
        .totals-row { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 13px; color: #666; }
        .totals-final { display: flex; justify-content: space-between; border-top: 2px solid #111; padding-top: 12px; margin-top: 4px; }
        .totals-final span:first-child { font-size: 15px; font-weight: 600; }
        .totals-final span:last-child { font-size: 20px; font-weight: 700; }
        .footer { margin-top: 48px; text-align: center; color: #aaa; font-size: 12px; border-top: 1px solid #eee; padding-top: 16px; }
      </style></head><body>
      <div class="header">
        <div>
          <div class="invoice-title">Invoice</div>
          <div class="invoice-num">${invoiceNumber}</div>
        </div>
        <div style="text-align:right">
          <span class="badge">Paid</span>
          <div class="date">${formatDate(order.created_at)}</div>
        </div>
      </div>
      <div class="billing">
        <div>
          <div class="label">Billed to</div>
          <div class="name">${customer.name || "Customer"}</div>
          <div class="email">${customer.email || ""}</div>
        </div>
        <div style="text-align:right">
          <div class="label">Order ID</div>
          <div class="name">#${order.id}</div>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th class="right">Qty</th>
            <th class="right">Unit price</th>
            <th class="right">Total</th>
          </tr>
        </thead>
        <tbody>
          ${order.items?.map(item => `
            <tr>
              <td>${item.product?.name || `Product #${item.product_id}`}</td>
              <td class="right">${item.quantity}</td>
              <td class="right">Rs.${Number(item.unit_price).toFixed(2)}</td>
              <td class="right">Rs.${(item.unit_price * item.quantity).toFixed(2)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      <div class="totals">
        <div class="totals-inner">
          <div class="totals-row"><span>Subtotal</span><span>Rs.${subtotal.toFixed(2)}</span></div>
          <div class="totals-row"><span>GST (18%)</span><span>Rs.${tax.toFixed(2)}</span></div>
          <div class="totals-final"><span>Total</span><span>Rs.${total.toFixed(2)}</span></div>
        </div>
      </div>
      <div class="footer">Thank you for your purchase!</div>
      </body></html>
    `);
    win.document.close();
    win.print();
  };

  if (loading) return (
    <div className="flex items-center justify-center py-24">
      <div className="text-center">
        <div className="w-10 h-10 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-3" />
        <p className="text-sm text-gray-400">Loading your orders...</p>
      </div>
    </div>
  );

  const totalSpend = orders.reduce((s, o) => {
    const sub = o.items?.reduce((a, i) => a + i.unit_price * i.quantity, 0) || 0;
    return s + sub * 1.18;
  }, 0);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">My Orders</h1>
          <p className="text-sm text-gray-400 mt-0.5">Track and manage your purchases</p>
        </div>
      </div>

      {/* Stats row */}
      {orders.length > 0 && (
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center">
                <TbShoppingBag size={18} className="text-indigo-600" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Total orders</p>
                <p className="text-lg font-semibold text-gray-800">{orders.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center">
                <TbCircleCheck size={18} className="text-green-600" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Completed</p>
                <p className="text-lg font-semibold text-gray-800">
                  {orders.filter(o => ["completed", "paid"].includes((o.status || "").toLowerCase())).length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-purple-50 flex items-center justify-center">
                <TbReceipt size={18} className="text-purple-600" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Total spent</p>
                <p className="text-lg font-semibold text-gray-800">&#8377;{totalSpend.toFixed(0)}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Orders list */}
      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 py-20 text-center">
          <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <TbPackage size={32} className="text-gray-300" />
          </div>
          <p className="text-base font-medium text-gray-600 mb-1">No orders yet</p>
          <p className="text-sm text-gray-400">Your order history will appear here</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {orders.map(order => {
            const subtotal = order.items?.reduce((s, i) => s + i.unit_price * i.quantity, 0) || 0;
            const tax = subtotal * 0.18;
            const total = subtotal + tax;
            const isOpen = expanded === order.id;
            const sc = statusColor(order.status);

            return (
              <div key={order.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:border-indigo-100 hover:shadow-sm transition-all">

                {/* Order row */}
                <div
                  onClick={() => toggle(order.id)}
                  className="flex items-center justify-between px-5 py-4 cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
                      <TbPackage size={20} className="text-indigo-500" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">Order #{order.id}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <TbCalendar size={12} className="text-gray-400" />
                        <p className="text-xs text-gray-400">
                          {formatDate(order.created_at)} &middot; {order.items?.length || 0} item{order.items?.length !== 1 ? "s" : ""}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span
                      className="text-xs font-medium px-3 py-1 rounded-full border"
                      style={{ background: sc.bg, color: sc.color, borderColor: sc.border }}
                    >
                      {order.status || "completed"}
                    </span>
                    <p className="text-base font-semibold text-gray-800 min-w-[80px] text-right">
                      &#8377;{total.toFixed(2)}
                    </p>
                    <div className="w-6 h-6 rounded-lg bg-gray-50 flex items-center justify-center">
                      {isOpen
                        ? <TbChevronUp size={14} className="text-gray-400" />
                        : <TbChevronDown size={14} className="text-gray-400" />
                      }
                    </div>
                  </div>
                </div>

                {/* Expanded details */}
                {isOpen && (
                  <div className="border-t border-gray-50 px-5 py-4">
                    <div className="bg-gray-50 rounded-xl overflow-hidden mb-4">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-100">
                            <th className="text-left px-4 py-2.5 text-xs text-gray-400 font-medium">Product</th>
                            <th className="text-center px-4 py-2.5 text-xs text-gray-400 font-medium">Qty</th>
                            <th className="text-right px-4 py-2.5 text-xs text-gray-400 font-medium">Price</th>
                            <th className="text-right px-4 py-2.5 text-xs text-gray-400 font-medium">Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {order.items?.map(item => (
                            <tr key={item.id} className="border-b border-gray-100 last:border-0">
                              <td className="px-4 py-3 text-gray-800 font-medium">
                                {item.product?.name || `Product #${item.product_id}`}
                              </td>
                              <td className="px-4 py-3 text-center text-gray-500">{item.quantity}</td>
                              <td className="px-4 py-3 text-right text-gray-500">&#8377;{Number(item.unit_price).toFixed(2)}</td>
                              <td className="px-4 py-3 text-right font-semibold text-gray-800">
                                &#8377;{(item.unit_price * item.quantity).toFixed(2)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => printInvoice(order)}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium px-4 py-2 rounded-lg transition"
                      >
                        <TbFileInvoice size={15} />
                        Download invoice
                      </button>
                      <div className="text-right">
                        <p className="text-xs text-gray-400 mb-0.5">Subtotal: &#8377;{subtotal.toFixed(2)} &middot; GST (18%): &#8377;{tax.toFixed(2)}</p>
                        <p className="text-base font-semibold text-gray-800">Total: &#8377;{total.toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CustomerOrders;