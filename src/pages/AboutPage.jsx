import usePageTitle from "../hooks/usePageTitle";

export default function AboutPage() {
    usePageTitle("Giới thiệu");

    return (
        <section className="container py-5">
            <div className="row justify-content-center">
                <div className="col-lg-8">

                    <h1 className="display-4 fw-bold mb-4">
                        Về chúng tôi
                    </h1>

                    <p className="lead text-secondary mb-5">
                        Blog App là dự án mẫu được xây dựng để thực hành
                        các kỹ năng React hiện đại và phát triển Frontend.
                    </p>

                    <div className="card border-0 shadow-sm mb-4">
                        <div className="card-body p-4">
                            <h3 className="h4 fw-bold mb-3">
                                Dự án này bao gồm
                            </h3>

                            <ul className="mb-0">
                                <li className="mb-2">
                                    Routing với React Router DOM
                                </li>

                                <li className="mb-2">
                                    Quản lý state với Context API & useReducer
                                </li>

                                <li className="mb-2">
                                    Atomic Design cho cấu trúc component
                                </li>

                                <li className="mb-2">
                                    Form handling và Validation
                                </li>

                                <li className="mb-2">
                                    Authentication cơ bản
                                </li>

                                <li>
                                    Responsive UI với Bootstrap 5
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="card border-0 shadow-sm">
                        <div className="card-body p-4">
                            <h3 className="h4 fw-bold mb-3">
                                Mục tiêu
                            </h3>

                            <p className="text-secondary mb-0">
                                Giúp lập trình viên nắm vững React thông qua
                                việc xây dựng một ứng dụng thực tế. Từ cách tổ
                                chức thư mục, chia nhỏ component, quản lý state,
                                routing, CRUD với API cho đến Responsive UI.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}