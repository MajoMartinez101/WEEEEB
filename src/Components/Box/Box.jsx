import { useNavigate } from 'react-router';
import { useState } from 'react';

function Box () {
    const navigate = useNavigate();
    const [nombre, setNombre] = useState('');

    const validarUsiario = () => {

        if (nombre === 'juan') {
             navigate('/menu', { state: nombre })

        } else {
        alert('No tienes acceso')
        }                     
                                                                                               
}

    return ( 
        <div>
            <h1>Bienvenida </h1>
            <input type="text" onChange={ (e) => setNombre (e.target.value) } />
            <button onClick={validarUsiario}>Iniciar sesion</button>
        </div>
       
    );

}
    export default Box;