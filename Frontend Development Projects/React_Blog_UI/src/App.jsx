
import { useState } from "react";
import Header from "./components/Header";
import BlogCard from "./components/BlogCard";
import posts from "./data/posts.json";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || post.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <Header />

      <main className="container">
        <h2>Explore Our Latest Stories</h2>
        <p className="intro">
          Read something interesting every day.
        </p>

        <div className="controls">
          <input
            type="text"
            placeholder="Search blog posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Beauty">Beauty</option>
            <option value="Technology">Technology</option>
          </select>
        </div>

        <div className="blog-grid">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))
          ) : (
            <p className="no-results">No blog posts found.</p>
          )}
        </div>
      </main>

      <footer className="footer">
        <p>© 2026 The Daily Blog. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
