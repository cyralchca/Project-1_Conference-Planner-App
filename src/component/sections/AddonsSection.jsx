import React from "react";
import { useDispatch } from "react-redux";
import { incrementAvQuantity, decrementAvQuantity } from "../../store/avSlice";

const AddonsSection = ({ items }) => {
  const dispatch = useDispatch();

  return (
    <section id="addons" className="addons-wrapper">
      <h1 className="section-title">Add-ons Selection</h1>
      <div className="addons-selection">
        {items.map((item, index) => (
          <div className="addons-card" key={index}>
            <div className="img">
              <img src={item.img} alt={item.name} />
            </div>
            <div className="addons-name">{item.name}</div>
            <div className="addons-cost">${item.cost}</div>
            <div className="addons-buttons">
              <button
                className="btn btn-warning"
                onClick={() => dispatch(decrementAvQuantity(index))}
              >
                &ndash;
              </button>
              <span className="quantity-value">{item.quantity}</span>
              <button
                className="btn btn-success"
                onClick={() => dispatch(incrementAvQuantity(index))}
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

export default AddonsSection;
