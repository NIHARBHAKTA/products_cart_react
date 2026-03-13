import "./ProductCard.css"

function ProductCard({ product }) {

return (
  <div className="card">

    <img src={product.image} alt={product.name} />

    <h3>{product.name}</h3>

    <p className="category">{product.category}</p>

    <h4>{product.price}</h4>

    <button>Add To Cart</button>

  </div>
)

}

export default ProductCard