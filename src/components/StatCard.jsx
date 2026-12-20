
const StatCard = ({ title, value, icon: Icon, color, description }) => {
  return (
    <div className="stat-card">

      <div className="stat-card-top">
        <div className="stat-icon" style={{ color }}>
          <Icon size={23} />
        </div>
      </div>

      <p className="stat-title">{title}</p>

      <h2 className="stat-value">{value}</h2>

      <p className="stat-description">
        {description}
      </p>

    </div>
  );
};

export default StatCard;
