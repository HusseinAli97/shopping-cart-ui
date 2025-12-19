import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
    const { addToCart} = useCart();
    return (
        <div className="bg-slate-500 rounded-lg shadow p-4 flex flex-col ">
            <img
                src={product.image}
                alt={product.name}
                className="h-40 object-cover rounded mb-4"
            />
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <p className="text-gray-700 text-sm mb-2">
                {product.description}
            </p>
            <p className="font-bold text-lg">
                ${product.price.toFixed(2)}
            </p>
            <button
                onClick={() => addToCart(product)}
                className="bg-blue-600 text-white mt-3 rounded py-2 px-4 transition hover:bg-blue-700 cursor-pointer ">
                Add To Cart
            </button>
        </div>
    );
};

export default ProductCard;
