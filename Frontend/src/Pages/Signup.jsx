
import React from 'react'
import api from '../axios/api'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
    const navi = useNavigate()
    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);

        const userData = Object.fromEntries(formData.entries());

        try {
            const response = await api.post('/signup', userData);
            console.log(response.data);

            if (response.data.success) {
                navi("/");
            }


        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-green-50 px-4 py-10">

            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-green-800">
                        Create Account
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Join Farmer World Wellbeing
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Full Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your full name"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email Address
                        </label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Create a password"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Location
                        </label>
                        <input
                            type="text"
                            name="location"
                            placeholder="Enter your village or city"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Land (in acres)
                        </label>
                        <input
                            type="number"
                            name="landInAcres"
                            placeholder="Enter land area"
                            min="0"
                            step="any"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-lg transition duration-200" 
                    >
                        Create Account
                    </button>

                </form>

                <p className="text-center text-sm text-gray-500 mt-6">
                    Already have an account?
                    <a href="/login" className="text-green-700 font-semibold ml-1 hover:underline">
                        Login
                    </a>
                </p>

            </div>
        </div>
    )
}

export default Signup
