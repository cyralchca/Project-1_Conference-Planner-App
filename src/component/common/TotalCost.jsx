import "../../../src/styles/TotalCost.css";

const TotalCost = ({ totalCosts, children }) => {
  const total_amount = totalCosts.venue + totalCosts.av + totalCosts.meals;

  return (
    <div className="totalcost-container">
      <div className="totalcost-card">
        <div className="header">
          <div className="totalcost-title">
            <h3>Total cost for the event</h3>
          </div>
        </div>
        <div>
          <h2 id="pre-fee-cost-display" className="totalcost-amount">
            ${total_amount}
          </h2>
          <div className="render-items">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default TotalCost;
