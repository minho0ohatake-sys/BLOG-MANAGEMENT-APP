import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { BlogContext } from "../context/BlogContext";
import PostForm from "../components/organisms/PostForm";

export default function PostCreatePage() {
    const { createPost } = useContext(BlogContext);
    const navigate = useNavigate();

    const handleCreatePost = async (formData) => {
        const newPost = await createPost(formData);

        navigate(`/posts/${newPost.id}`);
    };

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-12 col-lg-8">
                    <h1 className="text-center mb-4">
                        Tạo bài viết mới
                    </h1>

                    <PostForm
                        initialValues={{
                            title: "",
                            slug: "",
                            excerpt: "",
                            content: "",
                            tags: "",
                            status: "draft",
                        }}
                        onSubmit={handleCreatePost}
                        submitLabel="Tạo bài viết"
                    />
                </div>
            </div>
        </div>
    );
}