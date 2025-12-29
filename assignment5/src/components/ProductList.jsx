function ProductListFunction() {
    const ProductArray = [
  { id: 1, title: "Laptop", price: 1200 },
  { id: 2, title: "Phone", price: 800 },
  { id: 3, title: "Tablet", price: 600 }
    ]

    return (
            <div >
                {ProductArray.map((product) =>(

                    
               <div key={product.id}>
                    <h3>{product.title}</h3>

               </div>            

                
                
                
                
                
                ))}
               
                
            </div>

    );

}

export default ProductListFunction;