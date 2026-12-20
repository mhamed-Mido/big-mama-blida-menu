import './CategoryNavigation.css'
function CategoryNavigation({ menu }) {
  return (
    <section className="category-navigation">

      <h2>EXPLORE OUR MENU</h2>

      <div className="category-navigation-grid">

        {menu.map((category) => (
          <a
            key={category.id}
            href={`#${category.name.toLowerCase()}`}
            className="category-navigation-card"
          >
            <img src={category.image} alt={category.name} />

            <h3>{category.name}</h3>
          </a>
        ))}

      </div>

    </section>
  );
}

export default CategoryNavigation;




