import { useState, useEffect } from "react";
import { usePlacement } from "../context/PlacementContext";

const EditCompanyModal = ({ show, onClose, company }) => {
  const { companies, setCompanies } = usePlacement();

  const [form, setForm] = useState({
    role: "",
    package: "",
    status: "Applied",
  });

  // Sync selected company into form
  useEffect(() => {
    if (company) {
      setForm({
        role: company.role,
        package: company.package,
        status: company.status,
      });
    }
  }, [company]);

  // 🛑 Guard against null
  if (!show || !company) return null;

  const handleUpdate = () => {
    setCompanies(
      companies.map((c) =>
        c.id === company.id
          ? { ...c, ...form }
          : c
      )
    );
    onClose();
  };

  return (
    <div
      className="modal fade show d-block"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">Edit Application</h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body">
            <input
              className="form-control mb-3"
              placeholder="Role"
              value={form.role}
              onChange={(e) =>
                setForm({ ...form, role: e.target.value })
              }
            />

            <input
              type="number"
              className="form-control mb-3"
              placeholder="CTC (LPA)"
              value={form.package}
              onChange={(e) =>
                setForm({ ...form, package: e.target.value })
              }
            />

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

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={handleUpdate}>
              Save Changes
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default EditCompanyModal;
