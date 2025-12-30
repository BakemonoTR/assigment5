import { useState } from "react";
import ProductList from "./components/ProductList";




function ToggleProducts() {

  const [showProducts,setShowProducts] = useState(false);
  const [name,setName] = useState("");
  const [readyName,setReadyName] = useState("");

  const buttonClick = () => {
    setReadyName(name)}
  
  const ClickControl = () => {
    setShowProducts(!showProducts);

  };
  return (
      <div >
        
        <h1>React Product Dashboard</h1>
          <div>
             <input type="text" placeholder="your name" value={name} onChange={(e) => setName(e.target.value)}  />
          <button onClick={buttonClick}>Send</button>
          {readyName && <p>Hello {readyName}</p>}
          </div>
         
          <button onClick={ClickControl}>
          {showProducts ? "Hide Products" : "Show Products"}
        </button>
        

        {showProducts && (<div className="list"><ProductList></ProductList></div>)}


      </div>





  )

}
export default ToggleProducts;