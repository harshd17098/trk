import { useEffect, useState, useRef } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

function ProductForm() {
    const [form, setForm] = useState({ name: "", description: "", image: null });
    const fileInputRef = useRef(null);
    const navigate = useNavigate();
    const { id } = useParams(); // product id if editing
    const [preview, setPreview] = useState(null);

    // Load product when editing
    useEffect(() => {
        if (id) {
            axios
                .get(`http://localhost:5000/api/products/${id}`)
                .then((res) => {
                    const product = res.data;
                    setForm({
                        name: product.name || "",
                        description: product.description || "",
                        image: null, // user can re-upload
                    });

                    // Set image preview if exists
                    if (product.image) {
                        setPreview(`http://localhost:5000/uploads/${product.image}`);
                    }
                })
                .catch(() => toast.error("Failed to load product"));
        }
    }, [id]);


    const handleChange = (e) => {
        if (e.target.name === "image") {
            const file = e.target.files[0];
            setForm({ ...form, image: file });
            if (file) {
                setPreview(URL.createObjectURL(file)); // show new image preview
            }
        } else {
            setForm({ ...form, [e.target.name]: e.target.value });
        }
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();

        // Only append keys that are not null
        if (form.name) formData.append("name", form.name);
        if (form.description) formData.append("description", form.description);
        if (form.image) formData.append("image", form.image);

        try {
            if (id) {
                await axios.put(`http://localhost:5000/api/products/${id}`, formData);
                toast.success("Product updated!");
            } else {
                await axios.post("http://localhost:5000/api/products", formData);
                toast.success("Product added!");
            }
            navigate("/"); // go back to list
        } catch {
            toast.error("Something went wrong!");
        }
    };

    return (
        <div className="min-h-screen p-8 max-w-3xl mx-auto">
            {/* Heading */}
            <div className="flex justify-center items-center mb-6">
                <h1 className="text-2xl font-bold text-white">
                    {id ? "Edit Product" : "Add Product"}
                </h1>
            </div>

            {/* Back Button */}
            <div className="mb-5">
                <Link
                    to="/"
                    className="inline-flex items-center px-4 py-2 text-sm font-medium text-white 
            bg-gray-600 rounded-lg 
            hover:bg-gray-700 focus:ring-4 focus:outline-none 
            focus:ring-gray-300 dark:bg-gray-500 dark:hover:bg-gray-600 dark:focus:ring-gray-700
            transition transform duration-200 hover:scale-105 active:scale-95"
                >
                    ← Back to Home
                </Link>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="max-w-sm mx-auto space-y-5">
                {/* Name */}
                <div>
                    <label
                        htmlFor="name"
                        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                    >
                        Product Name
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter product name"
                        required
                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
              focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5
              dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white
              dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    />
                </div>

                {/* Description */}
                <div>
                    <label
                        htmlFor="description"
                        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                    >
                        Description
                    </label>
                    <textarea
                        id="description"
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Enter description"
                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
              focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5
              dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white
              dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    />
                </div>

                {/* Image */}
                <div>


                    <input
                        type="file"
                        id="image"
                        name="image"
                        ref={fileInputRef}
                        onChange={handleChange}
                        className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer 
              bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700
              dark:border-gray-600 dark:placeholder-gray-400"
                    />
                </div>
               
                {/* Show preview only when editing */}
                {id && preview && (
                    <div className="mb-4">
                        <img
                            src={preview}
                            alt="Product"
                            className="w-32 h-32 object-cover rounded"
                        />
                    </div>
                )}


                {/* Submit */}
                <button
                    type="submit"
                    className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none 
            focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center 
            dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                >
                    {id ? "Update Product" : "Add Product"}
                </button>
            </form>
        </div>
    );
}

export default ProductForm;
