import { Link } from "react-router-dom";

function NavBar() {
    return (
    <nav style={{ display: "flex", gap: "25px", margin: "20px" }}>
        <h1 style={{ fontSize: "22px" }}>Tienda Alvarez</h1>
        <div style={{ display: "flex", alignItems: "center", gap: "18px", }}>
        <Link to="/" style={{ textDecoration: "none", color: "blue" }}><b>Todos</b></Link>
        <Link to="/category/coca" style={{ textDecoration: "none", color: "blue" }}><b>Coca-Cola</b></Link>
        <Link to="/category/sprite" style={{ textDecoration: "none", color: "blue" }}><b>Sprite</b></Link>
        <Link to="/category/fanta" style={{ textDecoration: "none", color: "blue" }}><b>Fanta</b></Link>
        </div>
    </nav>
    );
}

export default NavBar;
