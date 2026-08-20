import { createContext, useState } from "react";

export const CartContext = createContext();

function CartProvider({ children }) {
    const [cart, setCart] = useState([]);

    function addToCart(product) {
        const existingProduct = cart.find((item) => item.id === product.id);

        if (existingProduct) {
            setCart(
                cart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );
        } else {
            setCart([...cart, { ...product, quantity: 1 }]);
        }
    }

    function increaseQuantity(id) {
        setCart(
            cart.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    }

    function decreaseQuantity(id) {
        const product = cart.find((item) => item.id === id);

        if (product && product.quantity === 1) {
            removeFromCart(id);
        } else {
            setCart(
                cart.map((item) =>
                    item.id === id ? { ...item, quantity: item.quantity - 1 } : item
                )
            );
        }
    }

    function removeFromCart(id) {
        setCart(cart.filter((item) => item.id !== id));
    }

    const totalPrice = cart.reduce((total, product) => {
        return total + product.price * product.quantity;
    }, 0);

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                increaseQuantity,
                decreaseQuantity,
                removeFromCart,
                totalPrice,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export default CartProvider;