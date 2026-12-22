
function Card({ title, description, category }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{description}</p>
      <small>Category: {category}</small>
    </div>
  );
}

export default Card;
