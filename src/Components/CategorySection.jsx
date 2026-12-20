import './CategorySection.css';
import MenuCard from "./MenuCard";

function CategorySection({ category }) {
  return (
    <section className="category-section" id={category.name.toLowerCase()}>
      
      <div className="category-header">
        <img src={category.image} alt={category.name} />

        <h2>{category.name}</h2>
      </div>

      <div className="category-items">
        {category.items.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>

    </section>
  );
}

export default CategorySection;
