import { usePlacement } from "../context/PlacementContext";
import SummaryCard from "../components/SummaryCard";

const Dashboard = () => {
  const { companies } = usePlacement();

  const total = companies.length;
  const interviews = companies.filter(c => c.status === "Interview").length;
  const offers = companies.filter(c => c.status === "Offer").length;

  return (
    <>
      <div className="mb-4 d-flex justify-content-between align-items-center">
        <div>
          <h2 className="fw-bold mb-1">Campus Placement Dashboard</h2>
          <p className="text-muted mb-0">
            Overview of placement applications and progress
          </p>
        </div>
      </div>


      {/* KPI Cards */}
      <div className="row">
        <SummaryCard
          title="Total Applications"
          count={total}
          color="primary"
        />
        <SummaryCard
          title="Interviews"
          count={interviews}
          color="warning"
        />
        <SummaryCard
          title="Offers Received"
          count={offers}
          color="success"
        />
      </div>

     
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">Application Status</h5>

          <div className="row text-center">
            <div className="col">
              <span className="badge bg-primary mb-2">Applied</span>
              <h4>{companies.filter(c => c.status === "Applied").length}</h4>
            </div>

            <div className="col">
              <span className="badge bg-info mb-2">Online Test</span>
              <h4>{companies.filter(c => c.status === "Online Test").length}</h4>
            </div>

            <div className="col">
              <span className="badge bg-warning mb-2">Interview</span>
              <h4>{interviews}</h4>
            </div>

            <div className="col">
              <span className="badge bg-danger mb-2">Rejected</span>
              <h4>{companies.filter(c => c.status === "Rejected").length}</h4>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Applications */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="mb-3">Recent Applications</h5>

          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Student</th>
                <th>Roll No</th>
                <th>Company</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {companies.slice(-5).reverse().map((c) => (
                <tr key={c.id}>
                  <td className="fw-semibold">{c.studentName}</td>
                  <td>{c.rollNo}</td>
                  <td>{c.name}</td>
                  <td>{c.role}</td>
                  <td>
                    <span
                      className={`badge ${
                        c.status === "Offer"
                          ? "bg-success"
                          : c.status === "Rejected"
                          ? "bg-danger"
                          : c.status === "Interview"
                          ? "bg-warning"
                          : c.status === "Online Test"
                          ? "bg-info"
                          : "bg-secondary"
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}

              {companies.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-muted">
                    No applications yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </>
  );
};

export default Dashboard;
