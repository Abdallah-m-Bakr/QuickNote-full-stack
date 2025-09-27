import "./Header.css";
import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../../Pages/context/AuthContext.jsx";
import AddNoteModal from "../AddNoteModal/AddNoteModal.jsx";

function Header() {
  const [showModal, setShowModal] = useState(false);
  const { token, setToken, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    navigate("/login");
  };

  return (
    <>
      <nav className="navbar navbar-expand-sm fixed-top bg-light shadow-sm">
        <div className="container-fluid">
          <Link to="/" className="navbar-brand d-flex align-items-center">
            <i className="fas fa-pencil-alt fs-4 me-2 text-primary"></i>
            <span className="quick">Quick</span>
            <span className="note">Note</span>
          </Link>

          {token && (
            <button
              className="btn btn-link d-flex align-items-center me-2"
              style={{ textDecoration: "none" }}
              onClick={() => setShowModal(true)}
            >
              <i className="fas fa-plus-circle me-1"></i> Add Note
            </button>
          )}

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapsibleNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-end"
            id="collapsibleNavbar"
          >
            <ul className="navbar-nav">
              {!token ? (
                <>
                  <li className="nav-item">
                    <Link
                      to="/login"
                      className="nav-link d-flex align-items-center"
                    >
                      <i className="fas fa-sign-in-alt me-1"></i> Login
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link
                      to="/register"
                      className="nav-link d-flex align-items-center"
                    >
                      <i className="fas fa-user-plus me-1"></i> Register
                    </Link>
                  </li>
                </>
              ) : (
                <li className="nav-item">
                  <button
                    className="nav-link btn btn-link d-flex align-items-center"
                    onClick={handleLogout}
                  >
                    <i className="fas fa-sign-out-alt me-1"></i> Logout
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>

      {showModal && <AddNoteModal onClose={() => setShowModal(false)} />}
    </>
  );
}

export default Header;
