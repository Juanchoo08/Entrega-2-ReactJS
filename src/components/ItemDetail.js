function ItemDetail({ name, price }) {
    return (
        <div style={{ border: "2px solid #999", padding: "21px", margin: "21px" }}>
        <h2>{name}</h2>
        <p>Precio: ${price}</p>
        <button>Agregar al carrito</button>
        </div>
    );
}

export default ItemDetail;