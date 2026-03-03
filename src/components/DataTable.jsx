import React from "react";

function DataTable({ columns, data, onDelete }) {
  return (
    <table className="table table-bordered">
      <thead>
        <tr>
          {columns.map((col, i) => (
            <th key={i}>{col}</th>
          ))}
          {onDelete && <th>Action</th>}
        </tr>
      </thead>
      <tbody>
        {data.length === 0 ? (
          <tr>
            <td colSpan="10" className="text-center">
              No Records Found
            </td>
          </tr>
        ) : (
          data.map((item, index) => (
            <tr key={item._id}>
              <td>{index + 1}</td>
              {columns.slice(1).map((col, i) => (
                <td key={i}>{item[col]}</td>
              ))}
              {onDelete && (
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => onDelete(item._id)}
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default DataTable;
