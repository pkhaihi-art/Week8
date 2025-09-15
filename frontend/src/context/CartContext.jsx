import { createContext, useContext, useReducer, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { CartAPI } from "../api";

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CART':
      return {
        ...state,
        cart: action.payload,
        loading: false
      };
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      };
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        loading: false
      };
    case 'UPDATE_ITEM_COUNT':
      return {
        ...state,
        itemCount: action.payload
      };
    case 'CLEAR_CART':
      return {
        ...state,
        cart: null,
        itemCount: 0
      };
    default:
      return state;
  }
};

const initialState = {
  cart: null,
  itemCount: 0,
  loading: false,
  error: null
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const { user } = useAuth();

  // Load cart when user logs in
  useEffect(() => {
    if (user) {
      loadCart();
      loadCartCount();
    } else {
      dispatch({ type: 'CLEAR_CART' });
    }
  }, [user]);

  const loadCart = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await CartAPI.get();
      dispatch({ type: 'SET_CART', payload: response.data.cart });
    } catch (error) {
      console.error("Error loading cart:", error);
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  };

  const loadCartCount = async () => {
    try {
      const response = await CartAPI.getCount();
      dispatch({ type: 'UPDATE_ITEM_COUNT', payload: response.data.itemCount });
    } catch (error) {
      console.error("Error loading cart count:", error);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      await CartAPI.add(productId, quantity);
      
      // Reload cart and count
      await Promise.all([loadCart(), loadCartCount()]);
      
      return { success: true };
    } catch (error) {
      console.error("Error adding to cart:", error);
      dispatch({ type: 'SET_ERROR', payload: error.response?.data?.message || error.message });
      return { success: false, error: error.response?.data?.message || error.message };
    }
  };

  const updateCartItem = async (itemId, quantity) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      await CartAPI.update(itemId, quantity);
      
      // Reload cart and count
      await Promise.all([loadCart(), loadCartCount()]);
      
      return { success: true };
    } catch (error) {
      console.error("Error updating cart item:", error);
      dispatch({ type: 'SET_ERROR', payload: error.response?.data?.message || error.message });
      return { success: false, error: error.response?.data?.message || error.message };
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      await CartAPI.remove(itemId);
      
      // Reload cart and count
      await Promise.all([loadCart(), loadCartCount()]);
      
      return { success: true };
    } catch (error) {
      console.error("Error removing from cart:", error);
      dispatch({ type: 'SET_ERROR', payload: error.response?.data?.message || error.message });
      return { success: false, error: error.response?.data?.message || error.message };
    }
  };

  const clearCart = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      await CartAPI.clear();
      
      dispatch({ type: 'CLEAR_CART' });
      
      return { success: true };
    } catch (error) {
      console.error("Error clearing cart:", error);
      dispatch({ type: 'SET_ERROR', payload: error.response?.data?.message || error.message });
      return { success: false, error: error.response?.data?.message || error.message };
    }
  };

  const value = {
    cart: state.cart,
    itemCount: state.itemCount,
    loading: state.loading,
    error: state.error,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    loadCart,
    loadCartCount
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
