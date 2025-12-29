import { useState } from "react";
import ProductListFunction from "./components/ProductList";



function ToggleProducts() {

  const [showProducts,setShowProducts] = useState(false);

  const ClickControl = () => {
    setShowProducts(!showProducts);

  };
  return (
      <div>
        <h1>React Product Dashboard</h1>

        <input type="text"
        placeholder="your name"
        />
        
        <button onClick={ClickControl}>
          {showProducts ? "Hide Products" : "Show Products"}
        </button>
        

        {showProducts && (<div className="list"><ProductListFunction></ProductListFunction></div>)}


      </div>





  )

}
export default ToggleProducts;