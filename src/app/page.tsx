"use client";
import React from "react";
import Link from "next/link";

const Contact = () => {
  return (
    <div className="min-h-screen bg-yellow-100 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-yellow-700">Contact Page</h1>
      <p className="mt-4 text-gray-700">You can contact us at: example@email.com</p>
      <nav className="mt-6 space-x-6">
        <Link href="/" className="text-lg text-gray-700 hover:text-yellow-600">Home</Link>
        <Link href="/about" className="text-lg text-gray-700 hover:text-yellow-600">About</Link>
      </nav>
    </div>
  );
};

export default Contact;
