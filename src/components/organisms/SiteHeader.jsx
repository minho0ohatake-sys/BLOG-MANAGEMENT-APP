import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function SiteHeader() {
    const { state, logout } = useAuth();

    return (
        <header className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
            <div className="container">
                <Link className="navbar-brand fw-bold" to="/">
                    Blog App
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainNavbar"
                    aria-controls="mainNavbar"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <nav className="collapse navbar-collapse" id="mainNavbar">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link" to="/">
                                Home
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/posts">
                                Blog
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/about">
                                About
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/admin/posts/new">
                                Admin
                            </Link>
                        </li>
                    </ul>

                    <div className="d-flex align-items-lg-center gap-2 flex-column flex-lg-row">
                        {state.isAuthenticated ? (
                            <>
                                <span className="text-light small">
                                    Xin chào, {state.user?.name}
                                </span>

                                <button
                                    className="btn btn-outline-light btn-sm"
                                    onClick={logout}
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link className="btn btn-primary btn-sm" to="/login">
                                Login
                            </Link>
                        )}
                    </div>
                </nav>
            </div>
        </header>
    );
}