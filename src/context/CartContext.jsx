import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cart, setCart] = useState(
        localStorage.getItem("productsCart")
            ? JSON.parse(localStorage.getItem("productsCart"))
            : []
    );
    useEffect(() => {
        const stringFyProducts = JSON.stringify(cart);
        localStorage.setItem("productsCart", stringFyProducts);
    }, [cart]);
    const addToCart = (product) => {
        setCart((prev) => {
            const itemExist = prev.find(
                (item) => item.id === product.id
            );
            if (itemExist) {
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, qty: item.qty + 1 }
                        : item
                );
            }
            return [...prev, { ...product, qty: 1 }];
        });
    };

    const removeItem = (id) => {
        setCart((prev) => prev.filter((item) => item.id !== id));
    };
    const clearCart = () => {
        setCart([]);
        localStorage.removeItem("productsCart");
    };
    return (
        <CartContext.Provider
            value={{ cart, addToCart, removeItem, clearCart }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}
