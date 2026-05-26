"use client";

import { useState } from "react";

export default function PaymentPage() {

  const [amount, setAmount] = useState("");

  const handlePayment = () => {

    if (!amount) {
      alert("Please enter amount");
      return;
    }

    const options = {
      key: "rzp_test_StwTApdCrwm0Cw",
      amount: Number(amount) * 100,
      currency: "INR",
      name: "Demo Payment",
      description: "Test Transaction",

      handler: function () {
        alert("Payment Paid Successfully ✅");
      },

      prefill: {
        name: "Venkateswarlu",
        email: "test@gmail.com",
        contact: "9999999999",
      },

      notes: {
        address: "Dummy Payment",
      },

      theme: {
        color: "#3399cc",
      },
    };

    const paymentObject = new (window as any).Razorpay(options);

    paymentObject.open();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-10 rounded-2xl shadow-xl text-center w-[400px]">

        <h1 className="text-3xl font-bold text-black mb-5">
          Razorpay Dummy Payment
        </h1>

        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full border p-3 rounded-lg mb-5 text-black"
        />

        <button
          onClick={handlePayment}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg w-full"
        >
          Pay Now
        </button>

      </div>

    </div>
  );
}