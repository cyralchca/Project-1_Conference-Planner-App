const ItemsDisplay = ({ items, numberOfPeople }) => {
  return (
    <div className="display-box1">
      {items.length === 0 ? (
        <div>
          <p>No items selected</p>
          <table className="table-item-data">
            <thead>
              <tr>
                <th>Name</th>
                <th>Unit Cost</th>
                <th>Quantity</th>
                <th>Subtotal</th>
              </tr>
            </thead>
          </table>
        </div>
      ) : (
        <table className="table-item-data">
          <thead>
            <tr>
              <th>Name</th>
              <th>Unit Cost</th>
              <th>Quantity</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={i}>
                <td>{item.name}</td>
                <td>{item.cost}</td>
                <td>
                  {item.type === "meals"
                    ? `For ${numberOfPeople} people`
                    : item.quantity}
                </td>
                <td>
                  {item.type === "meals"
                    ? item.cost * numberOfPeople
                    : item.cost * item.quantity}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ItemsDisplay;
