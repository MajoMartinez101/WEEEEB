import { useLocation } from "react-router";
function Menu() {
    const location = useLocation();
    return (
        <div>
            <h1>Hola bienvenido {location.state}</h1>
        </div>
    );
}
export default Menu;