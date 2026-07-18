import { Outlet } from "react-router-dom";
import SiteHeader from "../organisms/SiteHeader";
import SiteFooter from "../organisms/SiteFooter";

export default function BlogLayout({ children }) {
    return (
        <div className="d-flex flex-column min-vh-100 bg-light">
            <SiteHeader />

            <main className="container flex-grow-1 py-5">
                {children || <Outlet />}
            </main>

            <SiteFooter />
        </div>
    );
}