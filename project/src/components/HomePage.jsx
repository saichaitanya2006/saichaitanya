import{link} from 'react-router-dom'; 
const HomePage = () => {
  return (
    <div>
        <nav>
            <div>
                <img src="logo.png" alt="E-Commerce Logo" />
                <h1>Product management system</h1>
            </div>
            <div>
                <link to="/login">Login</link>
                <link to="/register">Register</link>
                <link to="/abouts us">abouts us</link>

            </div>
        </nav>
        <div>
            <p>Free shipping on orders over $50!</p>
            <p>24/7 Customer Support</p>
            <p>Easy Returns and Exchanges</p>
        </div>

        <h1>Welcome to the E-Commerce Store</h1>
        <p>Discover our wide range of products and enjoy shopping!</p>
    </div>
  );
}
export default HomePage;    