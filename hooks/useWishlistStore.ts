'use client'

import { create } from 'zustand'

interface WishlistStore {
  items: string[]
  addItem: (productId: string) => void
  removeItem: (productId: string) => void
  toggleItem: (productId: string) => void
  isInWishlist: (productId: string) => boolean
}

export const useWishlistStore = create<WishlistStore>((set, get) => ({
  items: ['1', '4', '9'],

  addItem: (productId) => {
    set((state) => ({
      items: [...state.items, productId],
    }))
  },

  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter((id) => id !== productId),
    }))
  },

  toggleItem: (productId) => {
    const { items, addItem, removeItem } = get()
    if (items.includes(productId)) {
      removeItem(productId)
    } else {
      addItem(productId)
    }
  },

  isInWishlist: (productId) => {
    return get().items.includes(productId)
  },
}))
