"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import API from "@/app/admin/lib/api";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [productId, setProductId] = useState(null);

  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/admin/dashboard");
      return;
    }

    // Check if we have an ID parameter for editing
    const id = searchParams.get('id');
    if (id) {
      setIsEditMode(true);
      setProductId(id);
      fetchProductData(id);
    }
  }, [searchParams]);

  const fetchProductData = async (id) => {
    setLoading(true);
    try {
      const res = await API.get(`/products/${id}`);
      const product = res.data;
      
      setName(product.name);
      setDescription(product.description || "");
      setPrice(product.price.toString());
      setStock(product.stock.toString());
    } catch (err) {
      setMessage("❌ " + (err.response?.data?.message || "Error fetching product data"));
      // If product not found, redirect back to list
      if (err.response?.status === 404) {
        setTimeout(() => {
          router.push('/admin/pages/product/list');
        }, 2000);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let res;
      const productData = { name, description, price, stock };

      if (isEditMode) {
        // Update existing product
        res = await API.put(`/products/${productId}`, productData);
        setMessage("✅ Product updated successfully");
        
        // Redirect to product list after successful update
        setTimeout(() => {
          router.push('/admin/pages/product/list');
        }, 1500);
      } else {
        // Add new product
        res = await API.post("/products/add", productData);
        setMessage("✅ " + res.data.message);
        
        // Clear form after successful add
        setName("");
        setDescription("");
        setPrice("");
        setStock("");
      }
    } catch (err) {
      setMessage("❌ " + (err.response?.data?.message || `Error ${isEditMode ? 'updating' : 'adding'} product`));
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    router.push('/admin/pages/product/list');
  };

  if (loading && isEditMode && !name) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {isEditMode ? 'Edit Product' : 'Add Product'}
          </h2>
          <button
            onClick={handleCancel}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            title="Cancel"
          >
            <i className="fas fa-times text-lg"></i>
          </button>
        </div>

        {isEditMode && (
          <div className="mb-4 p-3 bg-blue-50 text-blue-800 rounded-lg text-sm">
            <i className="fas fa-info-circle mr-2"></i>
            You are editing product ID: #{productId}
          </div>
        )}

        {message && (
          <div
            className={`mb-4 p-3 rounded text-center ${
              message.startsWith("✅") ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Product Name *
            </label>
            <input
              type="text"
              placeholder="Enter product name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={loading}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-black disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Description
            </label>
            <textarea
              placeholder="Enter description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={loading}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-black disabled:bg-gray-100 disabled:cursor-not-allowed"
              rows={4}
            ></textarea>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Price *
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              placeholder="Enter price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              disabled={loading}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-black disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Stock
            </label>
            <input
              type="number"
              min="0"
              placeholder="Enter stock quantity"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              disabled={loading}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-black disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  {isEditMode ? 'Updating...' : 'Adding...'}
                </>
              ) : (
                <>
                  <i className={`fas ${isEditMode ? 'fa-save' : 'fa-plus'} mr-2`}></i>
                  {isEditMode ? 'Update Product' : 'Add Product'}
                </>
              )}
            </button>
            
            <button
              type="button"
              onClick={handleCancel}
              disabled={loading}
              className="px-6 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
          </div>
        </form>

        {isEditMode && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              <i className="fas fa-clock mr-1"></i>
              Last updated: {new Date().toLocaleString()}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}