import { useState } from 'react';
import './App.css';
import Counter from './Counter';

function App() {

  const [exist, setExist] = useState(true);

  const handlerToggle = () => {
    setExist(!exist);
  }

  return (
    <div>
      <button onClick={handlerToggle}>toggle</button>
      {
        exist ? (
          <div>
            <Counter />
          </div>
        ) : (
          <div>
            <h1>counter not found </h1>
            </div>
        )
      }
    </div>
      

      
  );
}
export default App;