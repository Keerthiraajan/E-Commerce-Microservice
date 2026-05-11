import React from "react";
import "../css/cat.css";
import CategoryCard from "./CategoryCard";

const API_BASE_URL = "https://your-api.com"; // swap when backend is ready

const categories = [
  { id: 1, name: "Electronics", slug: "electronics", itemCount: 240, image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=70" },
  { id: 2, name: "Fashion",     slug: "fashion",     itemCount: 512, image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400&q=70" },
  { id: 3, name: "Books",       slug: "books",       itemCount: 183, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=70" },
  { id: 4, name: "Home",        slug: "home",        itemCount: 376, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=70" },
  { id: 5, name: "Sports",      slug: "sports",      itemCount: 129, image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&q=70" },
  { id: 6, name: "Beauty",      slug: "beauty",      itemCount: 298, image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&q=70" },
];

const Categories = () => {
  return (
    <section className="cat-section">
      <div className="cat-header">
        <h2 className="cat-title">Shop by category</h2>
        <button className="cat-view-all">View all →</button>
      </div>
      <div className="cat-grid">
        {categories.map((cat) => (
          <CategoryCard
            key={cat.id}
            name={cat.name}
           
            itemCount={cat.itemCount}
            image={cat.image}
            href={`${API_BASE_URL}/category/${cat.slug}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Categories;