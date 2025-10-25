import { useEffect, useState } from "react"; 
import { useLocation } from "react-router";
import "./Menu.css";

function Menu() {
    const location = useLocation();
    const [data, setData] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then((response) => response.json())
            .then((json) => setData(json))
            .catch((error) => console.log( error));
    }, []); 

    return (
        <div>
            <h1>Hola bienvenido {location.state}</h1>
           <li>className="cajitas{item.title}"</li>
            <ul>
                {data.map((item) => (
                    <li key={item.id}>{item.title}</li>
                ))
                }
            </ul>
        </div>
    );
}

export default Menu;
