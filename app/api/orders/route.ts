import { NextResponse } from 'next/server'
import { orders } from '@/data/products'

export async function GET() {
  return NextResponse.json(orders)
}
