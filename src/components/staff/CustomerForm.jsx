import React from "react";

const CustomerForm = ({ customer, setCustomer }) => (
  <div className="bg-white rounded-2xl border border-gray-100 p-5">
    <h2 className="text-sm font-semibold text-gray-700 mb-3">Customer Details</h2>
    <div className="grid grid-cols-2 gap-3">
      <div>
        <label className="text-xs text-gray-500 mb-1 block">Name *</label>
        <input
          type="text"
          placeholder="Customer name"
          value={customer.name}
          onChange={e => setCustomer(c => ({ ...c, name: e.target.value }))}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300"
        />
      </div>
      <div>
        <label className="text-xs text-gray-500 mb-1 block">Phone</label>
        <input
          type="text"
          placeholder="10-digit mobile number"
          value={customer.phone}
          onChange={e => setCustomer(c => ({ ...c, phone: e.target.value }))}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300"
        />
      </div>
    </div>
  </div>
);

export default CustomerForm;