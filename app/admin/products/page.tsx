'use client'

import { motion } from 'framer-motion'
import { products } from '@/data/products'
import { Button } from '@/components/ui/button'
import { Edit, Trash2, Plus } from 'lucide-react'
import Image from 'next/image'
import { formatPrice } from '@/lib/utils'

export default function AdminProducts() {
  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-serif text-3xl font-bold">Products</h1>
        <Button>
          <Plus size={18} className="mr-2" />
          Add Product
        </Button>
      </div>

      <div className="bg-white dark:bg-luxury-dark rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-cream-50 dark:bg-luxury-black">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-medium">Product</th>
                <th className="text-left px-6 py-4 text-sm font-medium">Category</th>
                <th className="text-left px-6 py-4 text-sm font-medium">Price</th>
                <th className="text-left px-6 py-4 text-sm font-medium">Stock</th>
                <th className="text-left px-6 py-4 text-sm font-medium">Status</th>
                <th className="text-left px-6 py-4 text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, i) => (
                <motion.tr
                  key={product.id}
                  className="border-t border-luxury-black/5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden">
                        <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{product.name}</p>
                        <p className="text-xs text-luxury-gray">{product.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm capitalize">{product.category}</td>
                  <td className="px-6 py-4 text-sm">{formatPrice(product.price)}</td>
                  <td className="px-6 py-4 text-sm">{product.stock}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${product.stock > 20 ? 'bg-green-100 text-green-700' : product.stock > 0 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                      {product.stock > 20 ? 'In Stock' : product.stock > 0 ? 'Low Stock' : 'Out of Stock'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-cream-100 rounded-lg transition-colors">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 hover:bg-red-100 text-red-500 rounded-lg transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
