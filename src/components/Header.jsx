import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";
import { useCart } from "../context/CartContext";

const Header = () => {
    const { cart, removeItem,clearCart } = useCart();
    const [showDropDown, setShowDropDown] = useState(false);
    const itemCount = cart.reduce((acc, item) => {
        return acc + item.qty;
    }, 0);
    const total = cart
        .reduce((acc, item) => acc + item.price * item.qty, 0)
        .toFixed(2);
    return (
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-blue-500">
                ShopMate
            </h1>
            <div className="relative">
                <button
                    className="cursor-pointer"
                    onClick={() => setShowDropDown(!showDropDown)}>
                    <FaShoppingCart className="text-2xl text-gray-700" />
                    {itemCount > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                            {itemCount}
                        </span>
                    )}
                </button>
                {showDropDown && (
                    <div className="absolute right-0 mt-2 w-80 bg-white border rounded shadow-lg z-50 border-black">
                        <div className="p-4">
                            <h2 className="font-semibold text-lg mb-2 text-black">
                                Cart Items
                            </h2>
                            {cart.length === 0 ? (
                                <p className="text-gray-500 text-sm">
                                    Your Cart is Empty
                                </p>
                            ) : (
                                <>
                                    <ul className="max-h-60 overflow-y-auto divide-y divide-gray-200 ">
                                        {cart.map((item) => (
                                            <li
                                                key={item.id}
                                                className="flex justify-between items-center py-2">
                                                <div className="text-black">
                                                    <p className="font-semibold">
                                                        {item.name}
                                                    </p>
                                                    <p className="text-sm text-gray-500">
                                                        {item.qty} X $
                                                        {item.price}
                                                    </p>
                                                </div>
                                                <button
                                                    onClick={() => {
                                                        removeItem(
                                                            item.id
                                                        );
                                                    }}
                                                    className="cursor-pointer text-black hover:text-red-500 transition">
                                                    {<FaXmark />}
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-4 flex justify-between font-semibold text-black">
                                        <span>Total:</span>
                                        <span>${total}</span>
                                    </div>
                                    <button onClick={()=>clearCart()} className="text-white font-semibold mt-2 text-center w-full py-2 px-4 rounded-lg cursor-pointer hover:bg-blue-700 transition bg-blue-500 ">Clear Cart</button>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
