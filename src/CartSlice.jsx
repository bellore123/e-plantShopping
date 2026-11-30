
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: []
};

const CartSlice = createSlice({
    name: 'cart',
    initialState,

    reducers: {
        // Add item to cart
        addItem: (state, action) => {
            state.items.push(action.payload);
        },

        // Remove item from cart
        removeItem: (state, action) => {
            state.items = state.items.filter(
                item => item.name !== action.payload
            );
        },

        // Update item quantity
        updateQuantity: (state, action) => {
            const { name, amount } = action.payload;

            const item = state.items.find(
                item => item.name === name
            );

            if (item) {
                item.quantity = amount;
            }
        }
    }
});

// Export actions
export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

// Export reducer
export default CartSlice.reducer;
