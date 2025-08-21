import React from 'react'
import Product from './Product'

export default function Products({products}) {
  return (
    <section className="h-fit pb-28 py-4 prod-auto-grid bg-gradient-to-b from-[#d3fac1] to-white px-2">
        {
            products.map((product, index) => {
                return (
                    <Product key={index} {...product} />
                )
            })
        }

    </section>
  )
}
