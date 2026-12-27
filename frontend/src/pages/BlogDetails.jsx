
import { useParams, Navigate } from "react-router-dom";
import { blogs } from "../data/blogsData";
import BlogDetailsHero from "../components/Blogs/BlogDetailsHero";

export default function BlogDetails() {
  const { slug } = useParams();

  // Find the blog using its URL slug
  const blog = blogs.find((item) => item.slug === slug);

  // Redirect to blogs page if blog does not exist
  if (!blog) {
    return <Navigate to="/blogs" replace />;
  }

  return (
    <main className="min-h-screen w-full bg-white">

      <BlogDetailsHero blog={blog} />

    </main>
  );
}