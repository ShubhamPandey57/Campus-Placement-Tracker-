import InsightCard from "../components/InsightCard";
import StatusChart from "../components/StatusChart";
import { usePlacement } from "../context/PlacementContext";

const Analytics = () => {
  const { companies } = usePlacement();

  return (
    <>
      {/* Header */}
      <div className="mb-4">
        <h2 className="fw-bold section-title">Placement Analytics</h2>
          <p className="text-muted mb-4">
            Visual insights into placement performance
          </p>

      </div>

      {/* Insight Cards */}
      <div className="row mb-4">
        <InsightCard
          title="Total Applications"
          value={companies.length}
          color="primary"
        />
        <InsightCard
          title="Offers"
          value={companies.filter(c => c.status === "Offer").length}
          color="success"
        />
        <InsightCard
          title="Rejected"
          value={companies.filter(c => c.status === "Rejected").length}
          color="danger"
        />
      </div>

      {/* Chart */}
      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <h5 className="mb-3 text-primary">
            📊 Application Status Overview
          </h5>
          <StatusChart companies={companies} />
        </div>
      </div>
    </>
  );
};

export default Analytics;
