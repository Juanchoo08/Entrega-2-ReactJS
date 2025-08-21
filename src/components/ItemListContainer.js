import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProducts } from "../products";
import Item from "./Item";

function ItemListContainer() {
    const [items, setItems] = useState([]);
    const { categoryId } = useParams();

    useEffect(() => {
    getProducts().then((res) => {
        if (categoryId) {
        setItems(res.filter((p) => p.category === categoryId));
        } else {
        setItems(res);
        }
    });
    }, [categoryId]);

    return (
    <div style={{ margin: "5px" }}>
        <h2>Nuestros Productos</h2>
        {items.map((p) => (
        <Item key={p.id} {...p} />
        ))}
    </div>
    );
}

export default ItemListContainer;