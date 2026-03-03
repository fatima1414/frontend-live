import { useEffect, useState } from "react";
import { api } from "../api/api";
import Swal from "sweetalert2";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [form, setForm] = useState({ category_id: "", Subcategory_id: "", p_name: "", p_price: "" });
  const [editId, setEditId] = useState(null);

  const loadData = async () => {
    try {
      const [p, c, s] = await Promise.all([
        api.product.get(),
        api.category.get(),
        api.subcategory.get(),
      ]);

      if (p.data.success) setProducts(p.data.records || []);
      if (c.data.success) setCategories(c.data.records || []);
      if (s.data.success) setSubCategories(s.data.records || []);
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Failed to load data", "error");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const saveProduct = async () => {
    if (!form.p_name || !form.p_price || !form.category_id || !form.Subcategory_id) {
      Swal.fire("Error", "All fields required", "error");
      return;
    }

    let res;
    if (editId) {
      res = await api.product.update(editId, form);
    } else {
      res = await api.product.create(form);
    }

    if (!res.data.success) {
      Swal.fire("Error", res.data.message, "error");
      return;
    }

    Swal.fire("Success", res.data.message, "success");
    setForm({ category_id: "", Subcategory_id: "", p_name: "", p_price: "" });
    setEditId(null);
    loadData();
  };

  const deleteProduct = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this product?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (confirm.isConfirmed) {
      const res = await api.product.delete(id);
      Swal.fire("Deleted", res.data.message, "success");
      loadData();
    }
  };

  // Filter subcategories by selected category for better UX
  const filteredSubCategories = subCategories.filter(
    (sub) => sub.Category_id?._id === form.category_id
  );

  return (
    <div className="container mt-4">
      <h4>Products</h4>

      <div className="card p-3 shadow mb-4">
        <select
          className="form-control mb-2"
          value={form.category_id}
          onChange={(e) => setForm({ ...form, category_id: e.target.value, Subcategory_id: "" })}
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>

        <select
          className="form-control mb-2"
          value={form.Subcategory_id}
          onChange={(e) => setForm({ ...form, Subcategory_id: e.target.value })}
        >
          <option value="">Select SubCategory</option>
          {filteredSubCategories.map((sub) => (
            <option key={sub._id} value={sub._id}>
              {sub.sub_name}
            </option>
          ))}
        </select>

        <input
          className="form-control mb-2"
          placeholder="Product Name"
          value={form.p_name}
          onChange={(e) => setForm({ ...form, p_name: e.target.value })}
        />

        <input
          className="form-control mb-2"
          placeholder="Price"
          type="number"
          value={form.p_price}
          onChange={(e) => setForm({ ...form, p_price: e.target.value })}
        />

        <button className="btn btn-primary" onClick={saveProduct}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>#</th>
            <th>Category</th>
            <th>Sub Category</th>
            <th>Name</th>
            <th>Price</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="7" className="text-center">
                No Records
              </td>
            </tr>
          ) : (
            products.map((prod, i) => (
              <tr key={prod._id}>
                <td>{i + 1}</td>
                <td>{prod.category_id?.name}</td>
                <td>{prod.Subcategory_id?.sub_name}</td>
                <td>{prod.p_name}</td>
                <td>{prod.p_price}</td>
                <td>{prod.status ? "Active" : "Inactive"}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => {
                      setForm({
                        category_id: prod.category_id?._id || "",
                        Subcategory_id: prod.Subcategory_id?._id || "",
                        p_name: prod.p_name,
                        p_price: prod.p_price,
                      });
                      setEditId(prod._id);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteProduct(prod._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
