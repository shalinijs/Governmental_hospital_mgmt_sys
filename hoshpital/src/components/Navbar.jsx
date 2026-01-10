import "../styles/navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">Govt Hospital</h2>
      <div className="nav-actions">
        <button className="nav-btn primary">Book Appointment</button>
        <button className="nav-btn danger">Emergency First Aid</button>
        <button className="nav-btn outline">Staff Login</button>
      </div>
    </nav>
  );
};

export default Navbar;
