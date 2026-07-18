import { Link } from "react-router-dom";

export default function SiteFooter() {
    return (
        <footer className="bg-dark text-light mt-auto py-3">
            <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
                <p className="mb-0 text-center text-md-start">
                    © 2026 Blog App. All rights reserved.
                </p>

                <nav className="d-flex flex-column flex-sm-row gap-2 gap-sm-3 text-center">
                    <Link className="text-light text-decoration-none" to="/">
                        Home
                    </Link>
                    <Link className="text-light text-decoration-none" to="/posts">
                        Blog
                    </Link>
                    <Link className="text-light text-decoration-none" to="/about">
                        About
                    </Link>
                </nav>
            </div>
        </footer>
    );
}