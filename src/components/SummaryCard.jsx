const SummaryCard = ({ title, count, color }) => {
  return (
    <div className="col-md-4">
      <div className={`card text-white bg-${color} shadow mb-4`}>
        <div className="card-body text-center py-4">
          <h6 className="text-uppercase">{title}</h6>
          <h1 className="fw-bold">{count}</h1>
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
