import { useState, useContext } from "react";
import userContext from "../context/userContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [text, settext] = useState("");
    const [password, setpassword] = useState("");
    const { setuser } = useContext(userContext);
    const navigate=useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setuser({ text, password });
        navigate("/profile");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-700 via-blue-600 to-teal-500 p-4">
            <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 w-full max-w-md transform transition-all duration-500 hover:scale-[1.02]">
                <h1 className="text-3xl md:text-4xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">
                    Login Here
                </h1>

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    {/* Email Input */}
                    <div>
                        <label className="block mb-2 text-sm font-semibold text-gray-700">
                            Email Address
                        </label>
                        <input
                            type="text"
                            value={text}
                            onChange={(e) => settext(e.target.value)}
                            placeholder="Example xyz@gmail.com"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-300 outline-none transition-all duration-300 hover:shadow-lg"
                        />
                    </div>

                    {/* Password Input */}
                    <div>
                        <label className="block mb-2 text-sm font-semibold text-gray-700">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setpassword(e.target.value)}
                            placeholder="Enter password here"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-300 outline-none transition-all duration-300 hover:shadow-lg"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full py-3 text-lg font-bold text-white rounded-lg bg-gradient-to-r from-blue-600 to-teal-500 shadow-md hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all duration-300"
                    >
                        Submit
                    </button>
                </form>

                {/* Footer Note */}
                <p className="text-sm text-gray-500 mt-6 text-center">
                    Secure login with modern UI ✨
                </p>
            </div>
        </div>
    );
};

export default Login;
