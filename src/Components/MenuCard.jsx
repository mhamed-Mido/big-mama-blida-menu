import './MenuCard.css'
function MenuCard({ item }) {
  return (
    <article className="menu-card">

      <div className="menu-card-info">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
      </div>

      <div className="menu-card-prices">
        {Object.entries(item.price).map(([size, price]) => (
          <div className="menu-price" key={size}>
            <span className="price-size">{size}</span>
            <span className="price-value">{price} DA</span>
          </div>
        ))}
      </div>

    </article>
  );
}

export default MenuCard;
