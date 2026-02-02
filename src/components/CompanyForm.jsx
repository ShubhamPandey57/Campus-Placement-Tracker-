import { useState } from "react";
import { usePlacement } from "../context/PlacementContext";

const CompanyForm = () => {
  const { companies, setCompanies } = usePlacement();

  const [form, setForm] = useState({
    studentName: "",
    rollNo: "",
    name: "",
    role: "",
    package: "",
    status: "Applied",
  });

  // ✅ ADD THIS FUNCTION
  const handleSubmit = (e) => {
    e.preventDefault();

    setCompanies([
      ...companies,
      {
        id: Date.now(),
        ...form,
      },
    ]);

    // Reset form
    setForm({
      studentName: "",
      rollNo: "",
      name: "",
      role: "",
      package: "",
      status: "Applied",
    });
  };

  return (
    <div className="card border-0 shadow-sm mb-4">
      <div className="card-body">
        <h5 className="mb-3 text-primary">➕ Add New Application</h5>


        <form onSubmit={handleSubmit} className="row g-3">
          <div className="col-md-3">
            <input
              className="form-control"
              placeholder="Student Name"
              required
              value={form.studentName}
              onChange={(e) =>
                setForm({ ...form, studentName: e.target.value })
              }
            />
          </div>

          <div className="col-md-2">
            <input
              className="form-control"
              placeholder="Roll No"
              required
              value={form.rollNo}
              onChange={(e) =>
                setForm({ ...form, rollNo: e.target.value })
              }
            />
          </div>

          <div className="col-md-3">
            <input
              className="form-control"
              placeholder="Company Name"
              required
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />
          </div>

          <div className="col-md-2">
            <input
              className="form-control"
              placeholder="Role"
              required
              value={form.role}
              onChange={(e) =>
                setForm({ ...form, role: e.target.value })
              }
            />
          </div>

          <div className="col-md-1">
            <input
              type="number"
              className="form-control"
              placeholder="CTC"
              required
              value={form.package}
              onChange={(e) =>
                setForm({ ...form, package: e.target.value })
              }
            />
          </div>

          <div className="col-md-1">
            <select
              className="form-select"
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value })
              }
            >
              <option>Applied</option>
              <option>Online Test</option>
              <option>Interview</option>
              <option>Offer</option>
              <option>Rejected</option>
            </select>
          </div>

          <div className="col-md-12">
            <button className="btn btn-primary w-100 fw-semibold">
              Add Application
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CompanyForm;
