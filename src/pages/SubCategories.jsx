import { useEffect, useState } from "react";
import { api } from "../api/api";
import Swal from "sweetalert2";

export default function SubCategories() {
  const [subCategories, setSubCategories] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ sub_name: "", Category_id: "" });
  const [editId, setEditId] = useState(null);

  const loadData = async () => {
    const subRes = await api.subcategory.get();
    const catRes = await api.category.get();

    if (subRes.data.success) setSubCategories(subRes.data.records || []);
    if (catRes.data.success) setCategories(catRes.data.records || []);
  };

  useEffect(() => {
    loadData();
  }, []);

  const saveSubCategory = async () => {
    if (!form.sub_name || !form.Category_id) {
      Swal.fire("Error", "All fields required", "error");
      return;
    }

    let res;
    if (editId) {
      res = await api.subcategory.update(editId, form);
    } else {
      res = await api.subcategory.create(form);
    }

    if (!res.data.success) {
      Swal.fire("Error", res.data.message, "error");
      return;
    }

    Swal.fire("Success", res.data.message, "success");
    setForm({ sub_name: "", Category_id: "" });
    setEditId(null);
    loadData();
  };

  const deleteSubCategory = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this subcategory?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (confirm.isConfirmed) {
      const res = await api.subcategory.delete(id);
      Swal.fire("Deleted", res.data.message, "success");
      loadData();
    }
  };

  return (
    <div className="container mt-4">
      <h4>Sub Categories</h4>

      <div className="card p-3 shadow mb-4">
        <select
          className="form-control mb-2"
          value={form.Category_id}
          onChange={(e) => setForm({ ...form, Category_id: e.target.value })}
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>

        <input
          className="form-control mb-2"
          placeholder="Sub Category Name"
          value={form.sub_name}
          onChange={(e) => setForm({ ...form, sub_name: e.target.value })}
        />

        <button className="btn btn-primary" onClick={saveSubCategory}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>#</th>
            <th>Category</th>
            <th>Sub Category</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {subCategories.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center">
                No Records
              </td>
            </tr>
          ) : (
            subCategories.map((sub, i) => (
              <tr key={sub._id}>
                <td>{i + 1}</td>
                <td>{sub.Category_id?.name}</td>
                <td>{sub.sub_name}</td>
                <td>{sub.status ? "Active" : "Inactive"}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => {
                      setForm({
                        sub_name: sub.sub_name,
                        Category_id: sub.Category_id?._id || "",
                      });
                      setEditId(sub._id);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteSubCategory(sub._id)}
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
