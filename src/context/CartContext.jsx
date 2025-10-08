import React, { createContext, useReducer, useContext } from 'react'

const CartStateContext = createContext()
const CartDispatchContext = createContext()

const initialState = { items: {} }

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const p = action.product
      const items = { ...state.items }
      if (items[p.id]) items[p.id].quantity += 1
      else items[p.id] = { product: p, quantity: 1 }
      return { ...state, items }
    }
    case 'INCREASE': {
      const id = action.id
      const items = { ...state.items }
      if (items[id]) items[id].quantity += 1
      return { ...state, items }
    }
    case 'DECREASE': {
      const id = action.id
      const items = { ...state.items }
      if (!items[id]) return state
      if (items[id].quantity <= 1) delete items[id]
      else items[id].quantity -= 1
      return { ...state, items }
    }
    case 'REMOVE': {
      const items = { ...state.items }
      delete items[action.id]
      return { ...state, items }
    }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)
  return (
    <CartStateContext.Provider value={state}>
      <CartDispatchContext.Provider value={dispatch}>
        {children}
      </CartDispatchContext.Provider>
    </CartStateContext.Provider>
  )
}

export const useCartState = () => useContext(CartStateContext)
export const useCartDispatch = () => useContext(CartDispatchContext)
