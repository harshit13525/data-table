import { useState } from "react";
import Searching from "./Components/Searching";
import Sorting from "./Components/Sorting";

function App() {
  const products = [
    {
      id: 1,
      title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
      price: 109.95,
      category: "men's clothing",
      image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
      rating: { rate: 3.9, count: 120 },
    },
    {
      id: 2,
      title: "Mens Casual Premium Slim Fit T-Shirts",
      price: 22.3,
      category: "men's clothing",
      image:
        "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
      rating: { rate: 4.1, count: 259 },
    },
    {
      id: 3,
      title: "Mens Cotton Jacket",
      price: 55.99,
      category: "men's clothing",
      image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png",
      rating: { rate: 4.7, count: 500 },
    },
    {
      id: 4,
      title: "Mens Casual Slim Fit",
      price: 15.99,
      category: "men's clothing",
      image: "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png",
      rating: { rate: 2.1, count: 430 },
    },
    {
      id: 5,
      title: "John Hardy Women's Legends Naga Bracelet",
      price: 695,
      category: "jewelery",
      image:
        "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png",
      rating: { rate: 4.6, count: 400 },
    },
    {
      id: 6,
      title: "Solid Gold Petite Micropave",
      price: 168,
      category: "jewelery",
      image:
        "https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_t.png",
      rating: { rate: 3.9, count: 70 },
    },
    {
      id: 7,
      title: "White Gold Plated Princess",
      price: 9.99,
      category: "jewelery",
      image:
        "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_t.png",
      rating: { rate: 3.0, count: 400 },
    },
    {
      id: 8,
      title: "Pierced Owl Rose Gold Plated",
      price: 10.99,
      category: "jewelery",
      image:
        "https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_QL65_ML3_t.png",
      rating: { rate: 1.9, count: 100 },
    },
    {
      id: 9,
      title: "WD 2TB Elements Portable External Hard Drive",
      price: 64,
      category: "electronics",
      image: "https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_t.png",
      rating: { rate: 3.3, count: 203 },
    },
    {
      id: 10,
      title: "SanDisk SSD PLUS 1TB",
      price: 109,
      category: "electronics",
      image: "https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_t.png",
      rating: { rate: 2.9, count: 470 },
    },
    {
      id: 11,
      title: "Silicon Power 256GB SSD",
      price: 109,
      category: "electronics",
      image: "https://fakestoreapi.com/img/71kWymZ+c+L._AC_SX679_t.png",
      rating: { rate: 4.8, count: 319 },
    },
    {
      id: 12,
      title: "WD 4TB Gaming Drive",
      price: 114,
      category: "electronics",
      image: "https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_t.png",
      rating: { rate: 4.8, count: 400 },
    },
    {
      id: 13,
      title: "Acer SB220Q 21.5 IPS Monitor",
      price: 599,
      category: "electronics",
      image: "https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_t.png",
      rating: { rate: 2.9, count: 250 },
    },
    {
      id: 14,
      title: "Samsung 49-Inch Curved Gaming Monitor",
      price: 999.99,
      category: "electronics",
      image: "https://fakestoreapi.com/img/81Zt42ioCgL._AC_SX679_t.png",
      rating: { rate: 2.2, count: 140 },
    },
    {
      id: 15,
      title: "BIYLACLESEN Women's Snowboard Jacket",
      price: 56.99,
      category: "women's clothing",
      image: "https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_t.png",
      rating: { rate: 2.6, count: 235 },
    },
    {
      id: 16,
      title: "Lock and Love Women's Moto Jacket",
      price: 29.95,
      category: "women's clothing",
      image: "https://fakestoreapi.com/img/81XH0e8fefL._AC_UY879_t.png",
      rating: { rate: 2.9, count: 340 },
    },
    {
      id: 17,
      title: "Rain Jacket Women Windbreaker",
      price: 39.99,
      category: "women's clothing",
      image: "https://fakestoreapi.com/img/71HblAHs5xL._AC_UY879_-2t.png",
      rating: { rate: 3.8, count: 679 },
    },
    {
      id: 18,
      title: "MBJ Women's Boat Neck V",
      price: 9.85,
      category: "women's clothing",
      image: "https://fakestoreapi.com/img/71z3kpMAYsL._AC_UY879_t.png",
      rating: { rate: 4.7, count: 130 },
    },
    {
      id: 19,
      title: "Opna Women's Short Sleeve Moisture",
      price: 7.95,
      category: "women's clothing",
      image: "https://fakestoreapi.com/img/51eg55uWmdL._AC_UX679_t.png",
      rating: { rate: 4.5, count: 146 },
    },
    {
      id: 20,
      title: "DANVOUY Womens T Shirt Casual Cotton Short",
      price: 12.99,
      category: "women's clothing",
      image: "https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_t.png",
      rating: { rate: 3.6, count: 145 },
    },
  ];

  const [search, setSearch] = useState("");
  const [order, setOrder] = useState("");

  let filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()),
  );

  if (order === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (order === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <>
      <div
        style={{display: "flex",gap: "20px",padding: "20px",}}
      >
        <Searching search={search} setSearch={setSearch} />

        <Sorting order={order} setOrder={setOrder} />
      </div>

      <div
        style={{display: "grid",gridTemplateColumns: "repeat(4,1fr)",gap: "20px",padding: "20px",}}
      >
        {filteredProducts.map((item) => (
          <div
            key={item.id}
            style={{border: "1px solid #ccc",padding: "10px",textAlign: "center",}}
          >
            <img src={item.image} width="150" height="150" alt={item.title} />
            <h3>{item.title}</h3>
            <h4>${item.price}</h4>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
