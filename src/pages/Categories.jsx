import { useEffect, useState } from "react";
import { api } from "../api/api";
import Swal from "sweetalert2";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  // Load categories
  const loadCategories = async () => {
    const res = await api.category.get();
    if (res.data.success) setCategories(res.data.records);
  };

  useEffect(() => {
    loadCategories();
  }, []);

  // Add / Update Category
  const saveCategory = async () => {
    if (!name.trim()) {
      Swal.fire("Warning", "Category name is required", "warning");
      return;
    }

    let res;
    if (editId) {
      res = await api.category.update(editId, { name });
    } else {
      res = await api.category.create({ name });
    }

    if (!res.data.success) {
      Swal.fire("Error", res.data.message, "error"); // duplicate / fail
      return;
    }

    Swal.fire(
      "Success",
      res.data.message,
      "success"
    );

    setName("");
    setEditId(null);
    loadCategories();
  };

  // Delete Category
  const deleteCategory = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this category?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (confirm.isConfirmed) {
      const res = await api.category.delete(id);
      Swal.fire("Deleted!", res.data.message, "success");
      loadCategories();
    }
  };

  return (
    <div className="container mt-4">
      <h4>Categories</h4>

      <div className="card p-3 shadow mb-4">
        <input
          className="form-control mb-2"
          placeholder="Category name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button className="btn btn-primary" onClick={saveCategory}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {categories.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center">
                No Records
              </td>
            </tr>
          ) : (
            categories.map((cat, i) => (
              <tr key={cat._id}>
                <td>{i + 1}</td>
                <td>{cat.name}</td>
                <td>{cat.status ? "Active" : "Inactive"}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => {
                      setName(cat.name);
                      setEditId(cat._id);
                    }}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteCategory(cat._id)}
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
