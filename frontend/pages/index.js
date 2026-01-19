import axios from "axios";
import ProductCard from "../components/ProductCard";

export default function Home({ products }) {
  return (
    <div>
      <h1>Kittoys Premium Store</h1>
      <div className="grid">
        {products.map(p => <ProductCard key={p._id} product={p} />)}
      </div>
    </div>
  );
}

export async function getServerSideProps() {
  const res = await axios.get(process.env.NEXT_PUBLIC_API_URL + "/products");
  return { props: { products: res.data } };
}
