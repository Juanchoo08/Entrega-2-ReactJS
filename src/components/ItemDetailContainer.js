import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../products";
import ItemDetail from "./ItemDetail";

function ItemDetailContainer() {
    const [item, setItem] = useState(null);
    const { itemId } = useParams();

    useEffect(() => {
    getProductById(itemId).then((res) => setItem(res));
    }, [itemId]);

    return (
    <div>
        {item ? <ItemDetail {...item} /> : <p>Cargando...</p>}
    </div>
    );
}

export default ItemDetailContainer;
