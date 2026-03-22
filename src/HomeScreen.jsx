import { useState, useEffect } from 'react'
import NavBar from './NavBar'
import Sale from './assets/sale1.png'
import GirlSale from './assets/girl_sale.avif'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify';

export default function HomeScreen() {
    const [products, setProducts] = useState([])
    const navigate = useNavigate()
    const notify = () => toast("This is test message");

    useEffect(() => {
        axios.get('https://fakestoreapi.com/products')
            .then(response => {
                setProducts(response.data);
            }
            )
            .catch(error => {
                console.error('There was an error!', error);
            });
    }, []);

    const handleClick = (id) => {
        console.log("Product clicked:", id);
        navigate(`/product/${id}`);
    }

    return (
        <>
            <NavBar />
            <div id="carouselExample" className="carousel slide">
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src={Sale} className="d-block w-100" />
                    </div>
                    <div className="carousel-item">
                        <img src={GirlSale} className="d-block w-100" alt="..." />
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>

            <div className="container my-5">
                <div className="row g-4">
                    {products.map(product => (
                        <div onClick={() => handleClick(product.id)} key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                            <div className="card h-100 shadow-sm border-0 transition" style={{ cursor: 'pointer' }}>
                                <div className="p-3 bg-light" style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <img src={product.image} alt={product.title} className="img-fluid" style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                                </div>
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title" style={{ fontSize: '1rem', fontWeight: '600', minHeight: '2.5rem', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical' }}>{product.title}</h5>
                                    <p className="card-text text-muted small" style={{ minHeight: '2.5rem', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical' }}>{product.description}</p>
                                    <p className="card-text text-success fw-bold mt-auto" style={{ fontSize: '1.25rem' }}>${product.price.toFixed(2)}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </>
    )
}
