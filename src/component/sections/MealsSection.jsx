import React from "react";
import { useDispatch } from "react-redux";
import { toggleMealSelection } from "../../store/mealsSlice";

const MealsSection = ({ items, numberOfPeople, setNumberOfPeople }) => {
  const dispatch = useDispatch();

  const handleMealSelection = (index) => dispatch(toggleMealSelection(index));

  return (
    <section id="meals" className="meals-wrapper">
      <h1 className="section-title">Meals Selection</h1>
      <div className="input-group">
        <label htmlFor="numberOfPeople">
          <h3>Number of People:</h3>
        </label>
        <input
          type="number"
          className="input-box"
          id="numberOfPeople"
          value={numberOfPeople}
          onChange={(e) => setNumberOfPeople(parseInt(e.target.value))}
          min="1"
        />
      </div>

      <div className="meal-section">
        {items.map((item, index) => (
          <div className="meal-item" key={index}>
            <div className="meal-inner">
              <input
                type="checkbox"
                id={`meal_${index}`}
                checked={item.selected}
                onChange={() => handleMealSelection(index)}
              />
              <label htmlFor={`meal_${index}`}>{item.name}</label>
            </div>
            <div className="meal-cost">{item.cost}</div>
          </div>
        ))}
      </div>
      <div className="total-cost">
        Total Cost: $
        {items.reduce(
          (sum, i) => (i.selected ? sum + i.cost * numberOfPeople : sum),
          0
        )}
      </div>
    </section>
  );
};

export default MealsSection;
