import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import usePageTitle from "../hooks/usePageTitle";

// chạy trực tiếp thêm /posts/12 để test
export default function PostDetailPage() {
    const { postId } = useParams();

    const [post, setPost] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    usePageTitle(post?.title || "Chi tiết bài viết");

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [postId]);

    useEffect(() => {
        async function fetchPostById() {
            try {
                setIsLoading(true);
                setError(null);

                const response = await fetch(
                    `https://post365-api.onschoolbootcamp.edu.vn/posts/${postId}`
                );

                if (response.status === 404) {
                    throw new Error("Bài viết không tồn tại");
                }

                if (!response.ok) {
                    throw new Error("Không thể tải chi tiết bài viết");
                }

                const data = await response.json();

                if (!data) {
                    throw new Error("Bài viết không tồn tại");
                }

                setPost(data);
            } catch (error) {
                setError(error.message);
                setPost(null);
            } finally {
                setIsLoading(false);
            }
        }

        fetchPostById();
    }, [postId]);

    if (isLoading) {
        return <p>Đang tải bài viết...</p>;
    }

    if (error || !post) {
        return (
            <div>
                <h2>{error || "Bài viết không tồn tại"}</h2>
                <Link to="/posts">← Quay lại danh sách bài viết</Link>
            </div>
        );
    }

    const tags = Array.isArray(post.tags)
        ? post.tags
        : post.tags
            ? post.tags.split(",").map((tag) => tag.trim()).filter(Boolean)
            : [];

    return (
        <article className="container py-5">
            <div className="mx-auto" style={{ maxWidth: "850px" }}>
                <Link
                    to="/posts"
                    className="btn btn-outline-primary btn-sm mb-4"
                >
                    ← Quay lại danh sách bài viết
                </Link>

                <div className="card shadow-sm border-0">
                    <div className="card-body p-4 p-md-5">
                        <h1 className="display-6 fw-bold mb-3">
                            {post.title}
                        </h1>

                        <div className="d-flex flex-column flex-md-row gap-3 text-muted mb-4">
                            <span>
                                <strong>Tác giả:</strong> {post.author}
                            </span>

                            <span>
                                <strong>Ngày tạo:</strong>{" "}
                                {post.createdAt
                                    ? new Date(post.createdAt).toLocaleDateString("vi-VN")
                                    : "Chưa có ngày tạo"}
                            </span>
                        </div>

                        {tags.length > 0 ? (
                            <div className="mb-4">
                                {tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="badge text-bg-primary me-2 mb-2"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        ) : (
                            <p className="text-muted mb-4">Chưa có tag</p>
                        )}

                        <hr />

                        <p
                            className="fs-5 lh-lg text-secondary"
                            style={{ whiteSpace: "pre-line" }}
                        >
                            {post.content}
                        </p>
                    </div>
                </div>
            </div>
        </article>
    );
}