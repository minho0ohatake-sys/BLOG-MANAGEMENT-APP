import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { BlogContext } from "../../context/BlogContext";

export default function PostCard({ post }) {
    const tags = Array.isArray(post.tags)
        ? post.tags
        : post.tags
        ? post.tags.split(",").map((tag) => tag.trim()).filter(Boolean)
        : [];

    const { deletePost } = useContext(BlogContext);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        const confirmed = window.confirm(
            "Bạn có chắc muốn xoá bài viết này không?"
        );

        if (!confirmed) return;

        setIsDeleting(true);
        await deletePost(post.id);
        setIsDeleting(false);
    };

    return (
        <article className="card post-card shadow-sm h-100">
            <div className="card-body d-flex flex-column">

                <h5 className="card-title">
                    {post.title}
                </h5>

                <p className="card-text text-muted">
                    {post.summary}
                </p>

                <p className="small text-secondary mb-3">
                    <strong>Tác giả:</strong> {post.author}
                    <br />
                    <strong>Ngày tạo:</strong>{" "}
                    {new Date(post.createdAt).toLocaleDateString("vi-VN")}
                </p>

                {tags.length > 0 && (
                    <div className="mb-3">
                        {tags.map((tag) => (
                            <span
                                key={tag}
                                className="badge bg-primary me-2 mb-2"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>
                )}

                <div className="mt-auto d-flex flex-wrap gap-2">

                    <Link
                        to={`/posts/${post.id}`}
                        className="btn btn-outline-primary btn-sm"
                    >
                        Xem
                    </Link>

                    <Link
                        to={`/admin/posts/${post.id}/edit`}
                        className="btn btn-warning btn-sm"
                    >
                        Sửa
                    </Link>

                    <button
                        className="btn btn-danger btn-sm"
                        onClick={handleDelete}
                        disabled={isDeleting}
                    >
                        {isDeleting ? "Đang xoá..." : "Xóa"}
                    </button>

                </div>
            </div>
        </article>
    );
}