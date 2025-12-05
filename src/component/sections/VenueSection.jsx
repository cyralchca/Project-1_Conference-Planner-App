import { useDispatch } from "react-redux";
import { incrementQuantity, decrementQuantity } from "../../store/venueSlice";

const VenueSection = ({ items }) => {
  const dispatch = useDispatch();

  const handleAdd = (i) => dispatch(incrementQuantity(i));
  const handleRemove = (i) => dispatch(decrementQuantity(i));

  return (
    <section id="venue" className="venue-wrapper">
      <h1 className="section-title">Venue Room Selection</h1>
      <div className="venue-selection">
        {items.map((item, index) => (
          <div className="venue-card" key={index}>
            <div className="img">
              <img src={item.img} alt={item.name} />
            </div>
            <div className="venue-name">{item.name}</div>
            <div className="venue-cost">${item.cost}</div>

            <div className="button-container">
              <button
                className="btn btn-warning"
                onClick={() => handleRemove(index)}
              >
                &ndash;
              </button>
              <span className="selected-count">{item.quantity}</span>
              <button
                className="btn btn-success"
                onClick={() => handleAdd(index)}
              >
                &#43;
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="total-cost">
        Total Cost: ${items.reduce((sum, i) => sum + i.cost * i.quantity, 0)}
      </div>
    </section>
  );
};

export default VenueSection;
