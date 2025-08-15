import { useContext } from "react";
import userContext from "../context/userContext";

const Profile = () => {
    const { user } = useContext(userContext);
    if (!user || !user.text) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-500 via-purple-600 to-blue-500 p-4">
                <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl p-8 max-w-md w-full text-center transform transition-all duration-500 hover:scale-[1.02]">
                    <h2 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
                        Please Login
                    </h2>
                    <p className="mt-3 text-gray-600">
                        You need to log in to view your profile.
                    </p>
                </div>
            </div>
        );
    }
    console.log("Profile    ",user);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-500 via-teal-500 to-blue-500 p-4">
            <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl p-8 max-w-md w-full text-center transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl">
                <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-green-500 to-teal-400">
                    Welcome User 🎉
                </h1>
                <p className="mt-3 text-gray-700 text-lg">
                    Glad to see you back, <span className="font-semibold text-green-600">{user.text}</span>!
                </p>
                <div className="mt-6">
                    <button className="px-6 py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-teal-500 to-blue-500 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300">
                        Explore Dashboard
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Profile;
