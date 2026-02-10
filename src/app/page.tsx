"use client"
import { useState } from "react"

/* ================= TYPES ================= */
type Product = {
  id: number
  name: string
  price: number
  rating: number
}

/* ================= MAIN PAGE ================= */
export default function Page() {
  const [view, setView] = useState<
    "home" | "products" | "contact" | "admin"
  >("home")

  const [isAdmin, setIsAdmin] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "Wireless Headphones", price: 120, rating: 4.8 },
    { id: 2, name: "Smart Watch", price: 90, rating: 4.6 },
    { id: 3, name: "Gaming Mouse", price: 45, rating: 4.7 },
  ])

  /* ================= ADMIN LOGIN ================= */
  function adminLogin() {
    if (email === "admin@hashimstore.com" && password === "123456") {
      setIsAdmin(true)
    } else {
      alert("Invalid admin credentials")
    }
  }

  /* ================= PRODUCT ACTIONS ================= */
  function addProduct() {
    setProducts([
      ...products,
      {
        id: Date.now(),
        name: "New Product",
        price: 99,
        rating: 4.5,
      },
    ])
  }

  function deleteProduct(id: number) {
    setProducts(products.filter(p => p.id !== id))
  }

  /* ================= UI ================= */
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-6 border-b border-zinc-800">
        <h1 className="text-2xl font-bold">Hashim Khokhar Store</h1>
        <div className="space-x-6">
          <button onClick={() => setView("home")}>Home</button>
          <button onClick={() => setView("products")}>Products</button>
          <button onClick={() => setView("contact")}>Contact</button>
          <button onClick={() => setView("admin")} className="text-blue-500">
            Admin
          </button>
        </div>
      </nav>

      {/* ================= HOME ================= */}
      {view === "home" && (
        <section className="py-32 text-center">
          <h2 className="text-5xl font-bold">
            Premium <span className="text-blue-500">E-Commerce</span>
          </h2>
          <p className="mt-4 text-zinc-400">
            Professional branded store demo
          </p>

          <div className="grid grid-cols-3 gap-6 max-w-5xl mx-auto mt-16">
            <Stat title="Orders" value="1,245" />
            <Stat title="Rating" value="⭐ 4.8" />
            <Stat title="Customers" value="890" />
          </div>
        </section>
      )}

      {/* ================= PRODUCTS ================= */}
      {view === "products" && (
        <section className="p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map(p => (
            <div
              key={p.id}
              className="bg-zinc-900 p-6 rounded-2xl hover:scale-105 transition"
            >
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <p className="text-zinc-400 mt-2">${p.price}</p>
              <p className="mt-1">⭐ {p.rating}</p>
              <button className="mt-4 w-full bg-blue-600 py-2 rounded-xl">
                Add to Cart
              </button>
            </div>
          ))}
        </section>
      )}

      {/* ================= CONTACT ================= */}
      {view === "contact" && (
        <section className="max-w-3xl mx-auto py-24 px-6">
          <h2 className="text-4xl font-bold">Contact Us</h2>
          <input
            className="w-full p-3 bg-zinc-900 mt-6 rounded-xl"
            placeholder="Your Email"
          />
          <textarea
            className="w-full p-3 bg-zinc-900 mt-4 rounded-xl"
            placeholder="Your Message"
          />
          <button className="mt-4 bg-blue-600 px-6 py-3 rounded-xl">
            Send Message
          </button>
        </section>
      )}

      {/* ================= ADMIN LOGIN ================= */}
      {view === "admin" && !isAdmin && (
        <section className="flex justify-center items-center py-32">
          <div className="bg-zinc-900 p-8 rounded-2xl w-96">
            <h2 className="text-2xl font-bold mb-6">Admin Login</h2>
            <input
              className="w-full p-3 mb-3 bg-zinc-800 rounded-xl"
              placeholder="Email"
              onChange={e => setEmail(e.target.value)}
            />
            <input
              type="password"
              className="w-full p-3 mb-4 bg-zinc-800 rounded-xl"
              placeholder="Password"
              onChange={e => setPassword(e.target.value)}
            />
            <button
              onClick={adminLogin}
              className="w-full bg-blue-600 py-3 rounded-xl"
            >
              Login
            </button>
          </div>
        </section>
      )}

      {/* ================= ADMIN DASHBOARD ================= */}
      {view === "admin" && isAdmin && (
        <section className="p-10">
          <h2 className="text-3xl font-bold">Admin Dashboard</h2>

          <div className="grid grid-cols-3 gap-6 mt-6">
            <Stat title="Orders" value="245" />
            <Stat title="Revenue" value="$12,400" />
            <Stat title="Products" value={products.length.toString()} />
          </div>

          <div className="mt-10 flex justify-between items-center">
            <h3 className="text-2xl font-semibold">Manage Products</h3>
            <button
              onClick={addProduct}
              className="bg-green-600 px-4 py-2 rounded-xl"
            >
              + Add Product
            </button>
          </div>

          <div className="mt-6 space-y-3">
            {products.map(p => (
              <div
                key={p.id}
                className="flex justify-between items-center bg-zinc-900 p-4 rounded-xl"
              >
                <span>{p.name}</span>
                <button
                  onClick={() => deleteProduct(p.id)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="text-center py-6 border-t border-zinc-800 text-zinc-400">
        © {new Date().getFullYear()} Hashim Khokhar Store
      </footer>
    </main>
  )
}

/* ================= STAT CARD ================= */
function Stat({ title, value }: { title: string; value: string }) {
  return (
    <div className="bg-zinc-900 p-6 rounded-2xl text-center">
      <p className="text-zinc-400">{title}</p>
      <h3 className="text-2xl font-bold mt-2">{value}</h3>
    </div>
  )
}
