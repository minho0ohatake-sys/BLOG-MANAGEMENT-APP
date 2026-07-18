import { Link } from "react-router-dom";
import usePageTitle from "../hooks/usePageTitle";

export default function NotFoundPage() {
    usePageTitle("404 - Không tìm thấy trang");

    return (
        <section className="container py-5">
            <div className="row justify-content-center">
                <div className="col-lg-7 text-center">

                    <div className="display-1 fw-bold text-primary">
                        404
                    </div>

                    <h1 className="fw-bold mt-3 mb-3">
                        Trang không tồn tại
                    </h1>

                    <p className="lead text-secondary mb-4">
                        Xin lỗi! Trang bạn đang tìm kiếm không tồn tại hoặc đã
                        được di chuyển.
                    </p>

                    <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
                        <Link
                            to="/"
                            className="btn btn-primary btn-lg"
                        >
                            🏠 Về trang chủ
                        </Link>

                        <Link
                            to="/posts"
                            className="btn btn-outline-secondary btn-lg"
                        >
                            📚 Xem bài viết
                        </Link>
                    </div>

                </div>
            </div>
        </section>
    );
}