import { useState } from "react";
import { usePlacement } from "../context/PlacementContext";
import EditCompanyModal from "./EditCompanyModal";

const CompanyTable = () => {
  const { companies, setCompanies } = usePlacement();

  // 🔍 Search & Filter
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // ✏️ Edit Modal
  const [showModal, setShowModal] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);

  // 🔄 Update status
  const updateStatus = (id, status) => {
    setCompanies(
      companies.map((c) =>
        c.id === id ? { ...c, status } : c
      )
    );
  };

  // ❌ Delete
  const deleteCompany = (id) => {
    setCompanies(companies.filter((c) => c.id !== id));
  };

  // 🎨 Status badge color
  const statusBadge = (status) => {
    switch (status) {
      case "Offer":
        return "bg-success";
      case "Rejected":
        return "bg-danger";
      case "Interview":
        return "bg-warning";
      case "Online Test":
        return "bg-info";
      default:
        return "bg-secondary";
    }
  };

  // 🔎 Filter logic
  const filteredCompanies = companies.filter((c) => {
    const matchesSearch =
      c.studentName.toLowerCase().includes(search.toLowerCase()) ||
      c.rollNo.toLowerCase().includes(search.toLowerCase()) ||
      c.name.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || c.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // 📤 Export to CSV
  const exportToCSV = () => {
    if (filteredCompanies.length === 0) return;

    const headers = [
      "Student Name",
      "Roll No",
      "Company",
      "Role",
      "CTC",
      "Status",
    ];

    const rows = filteredCompanies.map((c) => [
      c.studentName,
      c.rollNo,
      c.name,
      c.role,
      c.package,
      c.status,
    ]);

    const csvContent =
      [headers, ...rows]
        .map((row) => row.join(","))
        .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "placement_applications.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <h5 className="mb-3 text-primary">📋 Applications List</h5>

          {/* 🔍 Search, Filter & Export */}
          <div className="row mb-3 align-items-end">
            <div className="col-md-5">
              <input
                type="text"
                className="form-control"
                placeholder="Search by student, roll no or company"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="col-md-3">
              <select
                className="form-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Status</option>
                <option>Applied</option>
                <option>Online Test</option>
                <option>Interview</option>
                <option>Offer</option>
                <option>Rejected</option>
              </select>
            </div>

            <div className="col-md-4 text-end">
              <button
                className="btn btn-success"
                onClick={exportToCSV}
              >
                ⬇ Export CSV
              </button>
            </div>
          </div>

          {/* 📊 Table */}
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Student</th>
                <th>Roll No</th>
                <th>Company</th>
                <th>Role</th>
                <th>CTC</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredCompanies.map((c) => (
                <tr key={c.id}>
                  <td className="fw-semibold">{c.studentName}</td>
                  <td>{c.rollNo}</td>
                  <td>{c.name}</td>
                  <td>{c.role}</td>
                  <td>{c.package} LPA</td>

                  <td>
                    <span className={`badge ${statusBadge(c.status)} mb-2`}>
                      {c.status}
                    </span>

                    <select
                      className="form-select form-select-sm"
                      value={c.status}
                      onChange={(e) =>
                        updateStatus(c.id, e.target.value)
                      }
                    >
                      <option>Applied</option>
                      <option>Online Test</option>
                      <option>Interview</option>
                      <option>Offer</option>
                      <option>Rejected</option>
                    </select>
                  </td>

                  <td>
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => {
                        setSelectedCompany(c);
                        setShowModal(true);
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => deleteCompany(c.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredCompanies.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center text-muted">
                    No matching applications found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ✏️ Edit Modal */}
      <EditCompanyModal
        show={showModal}
        company={selectedCompany}
        onClose={() => setShowModal(false)}
      />
    </>
  );
};

export default CompanyTable;
