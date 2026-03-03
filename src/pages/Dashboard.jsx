import { useEffect, useState } from "react";
import { api } from "../api/api";

// ✅ ONLY THESE IMPORTS
import { Pie } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";

// ✅ Register once
Chart.register(ArcElement, Tooltip, Legend);

export default function Dashboard() {
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [subProducts,setProducts] = useState([])

  const loadData = async () => {
    const cat = await api.category.get();
    const sub = await api.subcategory.get();
    const pr = await api.product.get();

    setCategories(cat.data.records || []);
    setSubCategories(sub.data.records || []);
    setProducts(pr.data.records || []);
  };

  useEffect(() => {
    loadData();
  }, []);

  const pieData = {
    labels: ["Categories", "SubCategories","Products"],
    datasets: [
      {
        data: [categories.length, subCategories.length,subProducts.length],
        backgroundColor: ["#0d6efd", "#198754","#c723d3"],
      },
    ],
  };

  return (
    <div className="container mt-4">
      <h4 className="mb-4">Dashboard</h4>

      {/* Cards */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card shadow text-center p-3">
            <h6>Total Categories</h6>
            <h2 className="text-primary">{categories.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow text-center p-3">
            <h6>Total SubCategories</h6>
            <h2 className="text-success">{subCategories.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow text-center p-3">
            <h6>Total Products</h6>
            <h2 className="text-success">{subProducts.length}</h2>
          </div>
        </div>
      </div>

      

      <div className="row">
        {/* Pie Chart */}
        <div className="col-md-6">
          <div className="card shadow p-3">
            <h6 className="text-center">Overview</h6>
            <Pie data={pieData} />
          </div>
        </div>

        {/* Latest Categories */}
        <div className="col-md-6">
          <div className="card shadow p-3">
            <h6>Latest Categories</h6>

            <table className="table table-bordered mt-2">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                </tr>
              </thead>
              <tbody>
                {categories.slice(0, 5).map((cat, i) => (
                  <tr key={cat._id}>
                    <td>{i + 1}</td>
                    <td>{cat.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
