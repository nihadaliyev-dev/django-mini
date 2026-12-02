"use client"

import { useState } from "react"

export function AddToCartButton({ productId }: { productId: number }) {
    const [added, setAdded] = useState(false);

    return (
        <button type="button" onClick={() => setAdded((prev) => !prev)}
            className={`mt-4 w-full rounded-lg px-3 py-2 text-sm font-medium transition ${added
                ? "bg-emerald-600 text-white"
                : "bg-zinc-900 text-white hover:bg-zinc-700"
                }`}>
            {added ? `Səbətdədir (#${productId})` : "Səbətə at"}
        </button>
    );
}