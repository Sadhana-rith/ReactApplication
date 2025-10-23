import { useRef } from 'react';
import { createRoot } from 'react-dom/client';

function Test() {
  const inputElement = useRef();
  const myself=useRef();

  const focusInput = () => {
    inputElement.current.focus();
       if (myself.current) {
            //changes the button's color 
            // using useRef's current property
        
         myself.current.textContent="Focused";
            myself.current.style.backgroundColor = "red";

       }
  };

  return (
    <>
      <input type="text" ref={inputElement} />
      <button onClick={focusInput} ref={myself}>Focus Input</button>
    </>
  );
}
export default Test;