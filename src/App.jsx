import ProductCard from "./components/productCard/ProductCard"

function App() {

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: "₹1999",
      category: "Electronics",
      image: "headphone.jpg"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "₹2999",
      category: "Gadgets",
      image: "smartwatch.jpg"
    },
    {
      id: 3,
      name: "Running Shoes",
      price: "₹2499",
      category: "Fashion",
      image: "Running.jpg"
    }
  ]

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>OUR PRODUCTS</h1>

      <div className="product-container">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

    </div>
  )
}

export default App