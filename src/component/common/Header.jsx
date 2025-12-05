const Header = ({ navigateToProducts, showItems, setShowItems }) => {
  return (
    <header className="navbar navbar-event-conference">
      <div className="company-logo">Conference Expense Planner</div>
      <nav className="navbar-left">
        <div className="nav-links">
          <a href="#venue" onClick={() => navigateToProducts("#venue")}>
            Venue
          </a>
          <a href="#addons" onClick={() => navigateToProducts("#addons")}>
            Add-ons
          </a>
          <a href="#meals" onClick={() => navigateToProducts("#meals")}>
            Meals
          </a>
        </div>
        <button
          className="btn-details"
          onClick={() => setShowItems(!showItems)}
        >
          Show Details
        </button>
      </nav>
    </header>
  );
};

export default Header;
