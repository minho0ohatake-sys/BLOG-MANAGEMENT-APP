import { useContext, useEffect } from "react";
import { BlogContext } from "../context/BlogContext";
import PostCard from "../components/organisms/PostCard";
import usePageTitle from "../hooks/usePageTitle";

export default function PostListPage() {
    usePageTitle("Danh sách bài viết");

    const { state, loadPosts } = useContext(BlogContext);

    useEffect(() => {
        loadPosts();
    }, []);

    if (state.isLoadingList) {
        return (
            <main className="container py-4">
                <p className="text-center">Đang tải danh sách bài viết...</p>
            </main>
        );
    }

    if (state.listError) {
        return (
            <main className="container py-4">
                <p className="alert alert-danger">{state.listError}</p>
            </main>
        );
    }

    return (
        <main className="container py-4">
            <div className="mb-4">
                <h1 className="fw-bold">Danh sách bài viết</h1>
                <p className="text-muted mb-0">
                    Khám phá các bài viết mới nhất trong Blog App.
                </p>
            </div>

            {state.posts.length === 0 ? (
                <div className="alert alert-info">
                    Chưa có bài viết nào.
                </div>
            ) : (
                <div className="row g-4">
                    {state.posts.map((post) => (
                        <div
                            key={post.id}
                            className="col-12 col-md-6 col-lg-4"
                        >
                            <PostCard post={post} />
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}