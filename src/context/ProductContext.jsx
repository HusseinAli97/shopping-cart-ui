import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

const ProductContext = createContext();
export function ProductProvider({ children }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        const getData = async () => {
            try {
                const res = await fetch("/api/products");
                if (!res.ok) throw new Error("Field To Fetch Data");
                const data = await res.json();
                setProducts(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        getData();
    }, []);
    return (
        <ProductContext.Provider
            value={{
                products,
                loading,
                error,
            }}>
            {children}
        </ProductContext.Provider>
    );
}
//  custom hook
export function useProducts() {
    return useContext(ProductContext);
}
