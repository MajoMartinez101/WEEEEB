import './App.css'
import {BrowserRouter,Routes,Route,Link} from 'react-router';
import Box from './Components/Box/Box';
import Menu from './Components/menu/Menu';

function App() {

  return (
   <BrowserRouter>
           <Routes>
               <Route path="/" element={<Box />} />
               <Route path="/menu" element={<Menu />} />

               </Routes>
           </BrowserRouter>
  )
}

export default App


 // <>
    //  <div>
    //   <h1>Calcular</h1>
    //   <h2>Contador: {numero}</h2>
    //   <button onClick={sumar}>Sumar + 1</button>
    //   <button onClick={resta}>Restar - 1</button>
    //   {/* < Box nombre={"Majo"}/> */}
    //  </div>
    // </>