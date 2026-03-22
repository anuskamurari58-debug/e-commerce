import Navbar from './NavBar'
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function CartPage() {
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const fetchCartItems = async () => {
            try {
                axios.get('https://fakestoreapi.com/carts')
                .then(response => {
                    console.log('Cart items fetched:', response.data);
                    setCartItems(response.data);
                });
            } catch (error) {
                console.error('There was an error fetching the cart items!', error);
            }
        };

        fetchCartItems();
    }, [])
  return (
    <>
    <Navbar></Navbar>
    <div>
        <div className="container my-5">
            <h2>Your Cart</h2>
            
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <ul className="list-group">
                    {cartItems.map((item) => (
                        <li key={item.id} className="list-group-item">
                            <h5>Cart ID: {item.id}</h5>
                            <p>Date: {new Date(item.date).toLocaleDateString()}</p>
                            <ul>
                                {item.products.map((product) => (
                                    <li key={product.productId}>
                                        Product ID: {product.productId}, Quantity: {product.quantity}
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    </div>
    </>
  )
}
