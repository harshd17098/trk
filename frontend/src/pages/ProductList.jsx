import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

function ProductList() {
    const [products, setProducts] = useState([]);

    const fetchProducts = async () => {
        const res = await axios.get("http://localhost:5000/api/products");
        setProducts(res.data);
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure?")) {
            await axios.delete(`http://localhost:5000/api/products/${id}`);
            toast.success("Deleted!");
            fetchProducts();
        }
    };

    return (
        <div className="min-h-screen p-8 max-w-3xl mx-auto">
            <div className="flex justify-center">
                <h1 className="text-2xl font-bold mb-4 text-white">Products</h1>
            </div>
            <Link
                to="/add"
                className="mb-4 inline-block px-4 py-2 bg-blue-600 text-white rounded 
             transform transition duration-300 ease-in-out 
             hover:scale-105 hover:bg-blue-700 cursor-pointer"
            >
                Add Product
            </Link>


            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((p) => (
                    <div
                        key={p._id}
                        className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-md 
                 dark:bg-gray-800 dark:border-gray-700 
                 transform transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                    >
                        {p.image && (
                            <img
                                src={`http://localhost:5000/uploads/${p.image}`}
                                alt={p.name}
                                className="rounded-t-lg w-full h-40 object-cover"
                            />
                        )}
                        <div className="p-5">
                            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                                {p.name}
                            </h5>
                            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                                {p.description}
                            </p>
                            <div className="flex space-x-2">
                                <Link
                                    to={`/edit/${p._id}`}
                                    className="px-3 py-2 text-sm font-medium text-center text-white bg-yellow-400 rounded-lg hover:bg-yellow-500 focus:ring-4 focus:outline-none focus:ring-yellow-300 dark:bg-yellow-500 dark:hover:bg-yellow-600 dark:focus:ring-yellow-700"
                                >
                                    Edit
                                </Link>
                                <button
                                    onClick={() => handleDelete(p._id)}
                                    className="px-3 py-2 text-sm font-medium text-center text-white 
             bg-red-500 rounded-lg 
             transform transition duration-300 ease-in-out 
             hover:scale-105 hover:bg-red-600 
             focus:ring-4 focus:outline-none focus:ring-red-300 
             dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-800 
             cursor-pointer"
                                >
                                    Delete
                                </button>


                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
}

export default ProductList;
