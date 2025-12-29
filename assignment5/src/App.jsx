import { useState } from "react";




function ToggleProducts() {

  const [showProducts,setShowProducts] = useState(false);

  const ClickControl = () => {
    setShowProducts(!showProducts);

  };
  return (
      <div>
        <button onClick={ClickControl}>
          {showProducts ? "Hide" : "Show"}
        </button>

        {showProducts && <div className="list">list here</div>}


      </div>





  )

}