import BlogsHero from "../components/Blogs/BlogsHero";
import ExploreBlogs from "../components/Blogs/ExploreBlogs";
import TrendingBlogs from "../components/Blogs/TrendingBlogs";
import TripCategories from "../components/Blogs/TripCategories";

export default function Blogs() {
  return (
    <>
      <BlogsHero />
      <TrendingBlogs />
      <ExploreBlogs />
      <TripCategories />
    </>
  );
}