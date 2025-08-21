import { Link } from "react-router-dom";

function Item({ id, name, price }) {
    return (
    <div style={{ border: "2px solid lightblue", margin: "10px", padding: "10px" }}>
        <h3>{name}</h3>
        <p>Precio: ${price}</p>
        <Link to={`/item/${id}`}>Ver info</Link>
    </div>
    );
}

export default Item;
