import React, { useEffect, useState } from "react";
import { TbFileInvoice } from "react-icons/tb";
import API from "../../api/axios";

import CustomerForm  from "../../components/staff/CustomerForm";
import ProductPicker from "../../components/staff/ProductPicker";
import InvoiceView   from "../../components/staff/InvoiceView";

const StaffNewBill = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch]     = useState("");
  const [cart, setCart]         = useState([]);
  const [customer, setCustomer] = useState({ name: "", phone: "" });
  const [business, setBusiness] = useState(null);
  const [loading, setLoading]   = useState(false);
  const [invoice, setInvoice]   = useState(null);
  const [error, setError]       = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, businessRes] = await Promise.all([
          API.get("/products/"),
          API.get("/business/"),
        ]);
        setProducts(productsRes.data.filter(p => p.is_active && p.stock > 0));
        setBusiness(businessRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) =>
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));

  const removeFromCart = (id) =>
    setCart(prev => prev.filter(i => i.id !== id));

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const gstRate  = business?.gst_percentage ?? 18;
  const gstAmt   = (subtotal * gstRate) / 100;
  const total    = subtotal + gstAmt;

  const handleGenerateBill = async () => {
    if (!customer.name)    { setError("Customer name is required."); return; }
    if (cart.length === 0) { setError("Add at least one product.");  return; }
    setError("");
    try {
      setLoading(true);
      const res = await API.post("/orders/", {
        customer_name:  customer.name,
        customer_phone: customer.phone,
        items: cart.map(i => ({
          product_id: i.id,
          quantity:   i.qty,
          unit_price: i.price,
        })),
      });
      setInvoice({
        order_id:       res.data.id,
        invoice_number: `INV-${new Date().toISOString().slice(0,10).replace(/-/g,"")}-${String(res.data.id).padStart(4,"0")}`,
        customer_name:  customer.name,
        customer_phone: customer.phone,
        date:  new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
        items: cart,
        subtotal,
        gstAmt,
        total,
      });
      setCart([]);
      setCustomer({ name: "", phone: "" });
    } catch (err) {
      setError(err.response?.data?.detail ?? "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleNewBill = () => { setInvoice(null); setError(""); };

  if (invoice) return (
    <InvoiceView invoice={invoice} business={business} onNewBill={handleNewBill} />
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">New Bill</h1>
        <p className="text-sm text-gray-500 mt-0.5">Create invoice for a customer</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <CustomerForm customer={customer} setCustomer={setCustomer} />
          <ProductPicker
            products={products}
            search={search}
            setSearch={setSearch}
            cart={cart}
            onAdd={addToCart}
            onUpdateQty={updateQty}
            onRemove={removeFromCart}
          />
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-3">Bill Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>GST ({gstRate}%)</span><span>₹{gstAmt.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-semibold text-gray-800 text-base border-t border-gray-100 pt-2 mt-2">
                <span>Total</span><span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            {error && <p className="text-xs text-red-500 mt-3">{error}</p>}

            <button
              onClick={handleGenerateBill}
              disabled={loading}
              className="w-full mt-4 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium py-2.5 rounded-xl transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <TbFileInvoice size={17} />
              {loading ? "Generating..." : "Generate Invoice"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffNewBill;