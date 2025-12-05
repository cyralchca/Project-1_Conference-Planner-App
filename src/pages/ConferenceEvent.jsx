import { useState } from "react";
import { useSelector } from "react-redux";
import Header from "../component/common/Header";
import TotalCost from "../component/common/TotalCost";
import ItemsDisplay from "../component/common/ItemsDisplay";
import VenueSection from "../component/sections/VenueSection";
import AddonsSection from "../component/sections/AddonsSection";
import MealsSection from "../component/sections/MealsSection";
import "../styles/ConferenceEvent.css";

const ConferenceEvent = () => {
  const [showItems, setShowItems] = useState(false);
  const [numberOfPeople, setNumberOfPeople] = useState(1);

  const venueItems = useSelector((state) => state.venue);
  const avItems = useSelector((state) => state.av);
  const mealsItems = useSelector((state) => state.meals);

  const navigateToProducts = (idType) => {
    if (idType == "#venue" || idType == "#addons" || idType == "#meals") {
      if (showItems) {
        // Check if showItems is false
        setShowItems(!showItems); // Toggle showItems to true only if it's currently false
      }
    } 
  };

  // Compute total cost for each section
  const calculateTotalCost = (section) => {
    let total = 0;
    if (section === "venue") {
      venueItems.forEach((i) => (total += i.cost * i.quantity));
    } else if (section === "av") {
      avItems.forEach((i) => (total += i.cost * i.quantity));
    } else if (section === "meals") {
      mealsItems.forEach((i) => {
        if (i.selected) total += i.cost * numberOfPeople;
      });
    }
    return total;
  };

  // Calculate all totals
  const totalCosts = {
    venue: calculateTotalCost("venue"),
    av: calculateTotalCost("av"),
    meals: calculateTotalCost("meals"),
  };

  // Gather all selected items
  const getItemsFromTotalCost = () => {
    const items = [];
    venueItems.forEach(
      (i) => i.quantity > 0 && items.push({ ...i, type: "venue" })
    );
    avItems.forEach((i) => i.quantity > 0 && items.push({ ...i, type: "av" }));
    mealsItems.forEach(
      (i) => i.selected && items.push({ ...i, type: "meals" })
    );
    return items;
  };

  const items = getItemsFromTotalCost();

  return (
    <div>
      <Header
        showItems={showItems}
        setShowItems={setShowItems}
        navigateToProducts={navigateToProducts}
      />

      {/* Main content area */}
      <div>
        {!showItems ? (
          <div className="items-information">
            <section id="venue">
              <VenueSection items={venueItems} />
            </section>
            <section id="addons">
              <AddonsSection items={avItems} />
            </section>
            <section id="meals">
              <MealsSection
                items={mealsItems}
                numberOfPeople={numberOfPeople}
                setNumberOfPeople={setNumberOfPeople}
              />
            </section>
          </div>
        ) : (
          <div className="total-amount-detail">
            <TotalCost totalCosts={totalCosts}>
              <ItemsDisplay items={items} numberOfPeople={numberOfPeople} />
            </TotalCost>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConferenceEvent;
