import React from 'react'

const Home = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow-sm">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                    <a href="/" className="text-2xl font-bold text-indigo-600">
                        E-Comarce
                    </a>

                    <div className="hidden items-center gap-8 md:flex">
                        <a href="/" className="text-gray-700 transition hover:text-indigo-600">
                            Home
                        </a>
                        <a href="/shop" className="text-gray-700 transition hover:text-indigo-600">
                            Contact
                        </a>
                        <a href="/about" className="text-gray-700 transition hover:text-indigo-600">
                            About
                        </a>
                        <a href="/contact" className="text-gray-700 transition hover:text-indigo-600">
                            Sign Up
                        </a>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden items-center rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 md:flex">
                            <span className="mr-2 text-gray-500">🔍</span>
                            <input
                                type="text"
                                placeholder="Search products"
                                aria-label="Search products"
                                className="w-48 border-none bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
                            />
                        </div>
                        <button type="button" aria-label="Shopping cart" className="text-gray-600 hover:text-indigo-600">
                            🛒
                        </button>
                        <button type="button" aria-label="Shopping cart" className="text-gray-600 hover:text-indigo-600">
                            🛒
                        </button>

                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Home