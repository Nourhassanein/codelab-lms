function DashboardCard({ title, value }) {
  return (
    <div className="col-md-3 mb-4">

      <div className="dashboard-card">

        <h6>{title}</h6>

        <h2>{value}</h2>

      </div>

    </div>
  );
}

export default DashboardCard;