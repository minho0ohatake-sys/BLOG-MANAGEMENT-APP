import { Link } from "react-router-dom";
import usePageTitle from "../hooks/usePageTitle";

export default function HomePage() {
    usePageTitle("Trang chủ");

    return (
        <section className="container py-5">
            <div className="text-center py-5">
                <span className="badge rounded-pill text-bg-light text-primary mb-3">
                    Chào mừng đến với Blog App
                </span>

                <h1 className="display-4 fw-bold mb-3">
                    Chia sẻ kiến thức lập trình và công nghệ
                </h1>

                <p className="lead text-muted mx-auto mb-4" style={{ maxWidth: "720px" }}>
                    Nơi tổng hợp các bài viết về React, JavaScript,
                    Frontend Development và nhiều hơn nữa. Cập nhật những
                    xu hướng công nghệ mới nhất.
                </p>

                <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
                    <Link to="/posts" className="btn btn-primary btn-lg px-4">
                        Xem danh sách bài viết →
                    </Link>

                    <Link to="/about" className="btn btn-outline-secondary btn-lg px-4">
                        Về chúng tôi
                    </Link>
                </div>
            </div>

            <div className="row g-4 mt-4">
                <div className="col-12 col-md-4">
                    <div className="card h-100 border-0 shadow-sm">
                        <div className="card-body p-4">
                            <div className="fs-3 mb-3">⚡</div>
                            <h5 className="fw-bold">Hiệu năng cao</h5>
                            <p className="text-muted mb-0">
                                Tối ưu hóa trải nghiệm người dùng với tốc độ tải
                                trang cực nhanh.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-12 col-md-4">
                    <div className="card h-100 border-0 shadow-sm">
                        <div className="card-body p-4">
                            <div className="fs-3 mb-3">✅</div>
                            <h5 className="fw-bold">Chất lượng</h5>
                            <p className="text-muted mb-0">
                                Nội dung được biên soạn kỹ lưỡng, chính xác và dễ hiểu.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-12 col-md-4">
                    <div className="card h-100 border-0 shadow-sm">
                        <div className="card-body p-4">
                            <div className="fs-3 mb-3">📖</div>
                            <h5 className="fw-bold">Cập nhật</h5>
                            <p className="text-muted mb-0">
                                Luôn cập nhật những kiến thức mới nhất trong ngành.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}