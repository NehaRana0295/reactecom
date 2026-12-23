
import { Link } from "react-router-dom";

function Navbar({ cartCount }) {

  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

      <div className="container">

        {/* Website logo/name */}
        <Link className="navbar-brand" to="/">
          My MERN Store
        </Link>

        {/* Navigation links */}
        <div className="navbar-nav ms-auto">

          <Link className="nav-link" to="/">
            Home
          </Link>

          <Link className="nav-link" to="/products">
            Products
          </Link>

          <Link className="nav-link text-warning" to="/cart">
            Cart: {cartCount}
          </Link>

        </div>

      </div>

    </nav>

  );
}

export default Navbar;
