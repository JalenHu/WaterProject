import { useNavigate } from "react-router-dom"
import { useCart } from "../context/CartContext";

const CartSummary = () => {
    const navigate = useNavigate();
    const { cart } = useCart();
    const totalAmount = cart.reduce((sum, item) => sum + item.donationAmount, 0); // Replace with actual cart total from state/context

    return (
    <div style = {{
        position: "fixed",
        top: "10px",
        right: "20px",
        backgroundColor: "#f8f8fa",
        padding: "10px 15px",
        borderRadius: "8px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
        fontSize: "16px",

    }} 
    onClick={() => navigate('/cart')}>
        🛒 <strong>{totalAmount.toFixed(2)}</strong></div>
)
}

export default CartSummary;