import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, addProduct, deleteProduct } from "./features/inventorySlice";

function App() {
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.inventory);

  const [form, setForm] = useState({
    name: "",
    category: "select category",
    price: "",
    stock: "",
  });

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(
      addProduct({
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      })
    );

    setForm({ name: "", category: "select category", price: "", stock: "" });
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="w-[850px] bg-white shadow-xl rounded-2xl p-8">

        {/* Header  */}
        <h1 className="text-2xl font-semibold text-center mb-6 text-gray-700">
          Inventory System
        </h1>

        {/* Form  */}
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4 mb-6">
          <input
            className="border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400"
            placeholder="Product Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <select
            className="border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option>Select Category</option>
            <option>Electronics</option>
            <option>Clothing</option>
            <option>Food</option>
            <option>Furniture</option>
            <option>Other</option>
          </select>

          <input
            type="number"
            className="border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400"
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />

          <input
            type="number"
            className="border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400"
            placeholder="Stock"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
          />

          <button
            type="submit"
            className="col-span-2 bg-gray-800 text-white py-2 rounded-md hover:bg-gray-700 transition"
          >
            Add Product
          </button>
        </form>

        {/* Table */}
        <div className="max-h-[300px] overflow-y-auto border rounded-md">
          <table className="w-full text-center">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                <th className="p-2">Name</th>
                <th className="p-2">Category</th>
                <th className="p-2">Price</th>
                <th className="p-2">Stock</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>

            <tbody>
              {products.map((p) => (
                <tr
                  key={p.id}
                  className={`border-b hover:bg-gray-50 ${
                    p.stock < 5 ? "bg-red-50" : ""
                  }`}
                >
                  <td className="p-2">{p.name}</td>
                  <td className="p-2">{p.category}</td>
                  <td className="p-2 text-gray-800 font-medium">₹{p.price}</td>
                  <td className="p-2">{p.stock}</td>
                  <td className="p-2">
                    <button
                      onClick={() => dispatch(deleteProduct(p.id))}
                      className="text-red-500 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App