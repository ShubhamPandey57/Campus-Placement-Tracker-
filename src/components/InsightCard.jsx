const InsightCard = ({ title, value, color }) => {
  return (
    <div className="col-md-4">
      <div className={`card border-0 shadow-sm mb-4 bg-${color} text-white`}>
        <div className="card-body text-center py-4">
          <h6 className="text-uppercase">{title}</h6>
          <h1 className="fw-bold">{value}</h1>
        </div>
      </div>
    </div>
  );
};

export default InsightCard;
