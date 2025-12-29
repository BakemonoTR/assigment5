import Card from './Card';

function Product(props) {
    return(
        <Card>
            <h3>{props.title}</h3>
            <span>Price: {props.price}$</span>
        </Card>



    );


}
export default Product;