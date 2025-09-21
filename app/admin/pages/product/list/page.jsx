"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import API from "@/app/admin/lib/api";
import AdminTable from "@/app/admin/components/adminTable/page";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("../../dashboard");
      return;
    }
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products/list");
      setProducts(res.data);
    } catch (err) {
      setMessage("❌ " + (err.response?.data?.message || "Error fetching products"));
    } finally {
      setLoading(false);
    }
  };

  const handleEditProduct = (product) => {
    // Navigate to edit page or open edit modal
    router.push(`/admin/pages/product/add_products?id=${product.id}`);
  };

  const handleDeleteProduct = async (product) => {
    if (window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
      try {
        await API.delete(`/products/${product.id}`);
        setMessage("✅ Product deleted successfully");
        fetchProducts(); // Refresh the list
      } catch (err) {
        setMessage("❌ " + (err.response?.data?.message || "Error deleting product"));
      }
    }
  };

  const handleViewProduct = (product) => {
    // Navigate to product detail page or open view modal
    router.push(`/admin/pages/product/view/${product.id}`);
  };

  const handleRowClick = (product) => {
    // Optional: Navigate to product detail on row click
    router.push(`/admin/pages/product/view/${product.id}`);
  };

  // Define table columns
  const columns = [
    {
      key: 'id',
      label: 'ID',
      sortable: true,
      render: (value) => (
        <span className="font-mono text-blue-600 font-semibold">#{value}</span>
      )
    },
    {
      key: 'name',
      label: 'Product Name',
      sortable: true,
      render: (value, row) => (
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg mr-3 flex items-center justify-center">
            <i className="fas fa-box text-white text-sm"></i>
          </div>
          <div>
            <div className="font-medium text-gray-900">{value}</div>
          </div>
        </div>
      )
    },
    {
      key: 'description',
      label: 'Description',
      sortable: false,
      render: (value) => (
        <div className="max-w-xs">
          <div className="text-sm text-gray-700 truncate" title={value}>
            {value || '-'}
          </div>
        </div>
      )
    },
    {
      key: 'price',
      label: 'Price',
      sortable: true,
      render: (value) => (
        <span className="font-semibold text-green-600 text-lg">
          ${parseFloat(value).toFixed(2)}
        </span>
      )
    },
    {
      key: 'stock',
      label: 'Stock',
      sortable: true,
      render: (value) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
          value > 50 ? 'bg-green-100 text-green-800' : 
          value > 10 ? 'bg-yellow-100 text-yellow-800' : 
          value > 0 ? 'bg-orange-100 text-orange-800' :
          'bg-red-100 text-red-800'
        }`}>
          {value} {value === 1 ? 'unit' : 'units'}
        </span>
      )
    },
    {
      key: 'created_at',
      label: 'Created At',
      sortable: true,
      render: (value) => (
        <div className="text-sm text-gray-600">
          <div>{new Date(value).toLocaleDateString()}</div>
        </div>
      )
    }
  ];

  // Define table actions
  const actions = [
    {
      label: 'View',
      icon: 'fas fa-eye',
      variant: 'primary',
      onClick: handleViewProduct
    },
    {
      label: 'Edit',
      icon: 'fas fa-edit',
      variant: 'success',
      onClick: handleEditProduct
    },
    {
      label: 'Delete',
      icon: 'fas fa-trash',
      variant: 'danger',
      onClick: handleDeleteProduct
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Product Management</h1>
          <p className="text-gray-600">Manage your product inventory and details</p>
        </div>

        {/* Action Bar */}
        <div className="mb-6 flex justify-between items-center">
          <div className="flex space-x-3">
            <button
              onClick={() => router.push('/admin/pages/product/add_products')}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              <i className="fas fa-plus mr-2"></i>
              Add New Product
            </button>
            <button
              onClick={fetchProducts}
              className="inline-flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
            >
              <i className="fas fa-refresh mr-2"></i>
              Refresh
            </button>
          </div>
          
          {/* Stats */}
          <div className="flex space-x-4 text-sm">
            <div className="bg-white px-4 py-2 rounded-lg shadow-sm">
              <span className="text-gray-500">Total Products:</span>
              <span className="font-semibold text-gray-900 ml-1">{products.length}</span>
            </div>
            <div className="bg-white px-4 py-2 rounded-lg shadow-sm">
              <span className="text-gray-500">In Stock:</span>
              <span className="font-semibold text-green-600 ml-1">
                {products.filter(p => p.stock > 0).length}
              </span>
            </div>
            <div className="bg-white px-4 py-2 rounded-lg shadow-sm">
              <span className="text-gray-500">Out of Stock:</span>
              <span className="font-semibold text-red-600 ml-1">
                {products.filter(p => p.stock === 0).length}
              </span>
            </div>
          </div>
        </div>

        {/* Message Display */}
        {message && (
          <div className={`mb-6 p-4 rounded-lg ${
            message.startsWith('✅') 
              ? 'bg-green-100 text-green-800 border border-green-200' 
              : 'bg-red-100 text-red-800 border border-red-200'
          }`}>
            <div className="flex items-center">
              <i className={`fas ${message.startsWith('✅') ? 'fa-check-circle' : 'fa-exclamation-circle'} mr-2`}></i>
              {message}
            </div>
          </div>
        )}

        {/* Admin Table */}
        <AdminTable
          title="Products List"
          data={products}
          columns={columns}
          actions={actions}
          loading={loading}
          onRowClick={handleRowClick}
          emptyMessage="No products found. Click 'Add New Product' to get started."
          itemsPerPage={10}
          className="shadow-lg"
        />
      </div>
    </div>
  );
}