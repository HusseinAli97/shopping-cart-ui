import { useEffect, useState } from "react";
import ProductList from "./Components/ProductList";
import Header from "./components/Header";

const APP = () => {
    return (
        <>
        <Header/>
        <div className="min-h-screen p-6  ">
            <h1 className="text-3xl font-bold mb-6">
                🛒 Product Catalog
            </h1>
            <ProductList />
        </div>
        </>
    );
};

export default APP;
