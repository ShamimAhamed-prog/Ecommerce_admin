"use client";

import { useState, useEffect } from "react";
import { redirect } from "next/navigation";
import API from "@/app/admin/lib/api";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) redirect("../../dashboard");

    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products/list"); // Adjust endpoint if needed
      setProducts(res.data);
    } catch (err) {
      setMessage("❌ " + (err.response?.data?.message || "Error fetching products"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Product List</h1>

      {message && (
        <div className="mb-4 p-3 rounded bg-red-100 text-red-800 text-center">{message}</div>
      )}

      {loading ? (
        <p className="text-center text-gray-700">Loading products...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg shadow-md">
            <thead className="bg-blue-500 text-white">
              <tr>
                <th className="py-2 px-4 text-left">ID</th>
                <th className="py-2 px-4 text-left">Name</th>
                <th className="py-2 px-4 text-left">Description</th>
                <th className="py-2 px-4 text-left">Price</th>
                <th className="py-2 px-4 text-left">Stock</th>
                <th className="py-2 px-4 text-left">Created At</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-4 text-gray-600">
                    No products found
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b hover:bg-gray-50 transition-colors duration-200"
                  >
                    <td className="py-2 px-4 text-gray-700">{product.id}</td>
                    <td className="py-2 px-4 text-gray-700">{product.name}</td>
                    <td className="py-2 px-4 text-gray-700">{product.description}</td>
                    <td className="py-2 px-4 text-gray-700">{product.price}</td>
                    <td className="py-2 px-4 text-gray-700">{product.stock}</td>
                    <td className="py-2 px-4 text-gray-700">{new Date(product.created_at).toLocaleString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
