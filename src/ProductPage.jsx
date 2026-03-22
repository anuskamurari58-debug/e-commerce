import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios';
import Navbar from './NavBar';
import { ToastContainer, toast } from 'react-toastify';

export default function ProductPage() {
    const [product, setProduct] = useState(null);
    const addToCartMessage = () => toast("Product added to cart!");

    const { id } = useParams();

    useEffect(() => {
        axios.get("https://fakestoreapi.com/products/" + id)
            .then(response => {
                setProduct(response.data);
            })
            .catch(error => {
                console.error('There was an error!', error);
            });

    }, [id]);

    const addToCart = () => {
        console.log(`Product ${id} added to cart.`);
        axios.post("https://fakestoreapi.com/carts", {
            date: new Date(),
            products: [{ productId: id, quantity: 1 }]
        })
            .then(response => {
                console.log('Add to cart response:', response.data);
                addToCartMessage();
            })
    }

    return (
        <div>
            <Navbar></Navbar>
            <ToastContainer />
            {product ? (
                <div className="container my-5">
                    <div className="row">
                        <div className="col-md-6">
                            <img src={product.image} alt={product.title} className="img-fluid" />
                        </div>
                        <div className="col-md-6">
                            <h2>{product.title}</h2>
                            <p className="text-muted">{product.category}</p>
                            <h4 className="text-primary">${product.price}</h4>
                            <p>{product.description}</p>
                            <button className="btn btn-success" onClick={addToCart}>Add to Cart</button>
                        </div>
                    </div>
                </div>
            ) : (
                <p>Loading product details...</p>
            )}
        </div>
    )
}
