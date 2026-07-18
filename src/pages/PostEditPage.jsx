import { useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { BlogContext } from "../context/BlogContext";
import PostForm from "../components/organisms/PostForm";

export default function PostEditPage() {
  const { postId } = useParams();
  const navigate = useNavigate();

  const {
    state,
    loadPostById,
    updatePost,
  } = useContext(BlogContext);

  useEffect(() => {
    loadPostById(postId);
  }, [postId]);

  const handleUpdatePost = async (formData) => {
    await updatePost(postId, formData);

    navigate(`/posts/${postId}`);
  };

  if (state.isLoadingDetail) {
    return (
      <div className="container py-5 text-center">
        <p className="text-muted">Đang tải bài viết...</p>
      </div>
    );
  }

  if (state.detailError) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">
          {state.detailError}
        </div>
      </div>
    );
  }

  if (!state.currentPost) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning">
          Không tìm thấy bài viết.
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <h1 className="text-center mb-4">
            Chỉnh sửa bài viết
          </h1>

          <PostForm
            initialValues={state.currentPost}
            onSubmit={handleUpdatePost}
            submitLabel="Cập nhật bài viết"
          />
        </div>
      </div>
    </div>
  );
}