import React from "react";

type CategoryCardProps = {
  name: string;
  itemCount: number;
  image: string;
  href: string;
};

const CategoryCard = ({ name, itemCount, image, href }: CategoryCardProps) => {
  return (
    <a href={href} className="cat-card">
      <div className="cat-img-wrap">
        <img className="cat-img" src={image} alt={name} loading="lazy" />
      </div>
      <div className="cat-label">
        <p className="cat-name">{name}</p>
        <p className="cat-sub">{itemCount} items</p>
      </div>
    </a>
  );
};

export default CategoryCard;