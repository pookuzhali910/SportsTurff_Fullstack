
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";

function OwnerLogin() {
    const [logindata, setLogindata] = useState({
        email: "",
        password: ""
    });

    const navigate = useNavigate();

    function handlechange(e) {
        setLogindata({
            ...logindata,
            [e.target.name]: e.target.value
        });
    }

    const formsubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post("/api/users/login", {
                ...logindata,
                role: "owner"
            });

            if (response.data.success === true) {
                alert("Owner Login Successful");

                localStorage.setItem("token", response.data.token);

                navigate("/owner/dashboard", {
                    state: response.data.user
                });
            }

        } catch (error) {
            console.log(error.response?.data || error.message);
            alert(error.response?.data?.message || "Login failed");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

                <h1 className="text-3xl font-bold text-center mb-2">
                    Owner Login
                </h1>

                <p className="text-gray-500 text-center mb-6">
                    Login to Manage Your TurfNest
                </p>

                <form onSubmit={formsubmit}>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        name="email"
                        onChange={handlechange}
                        required
                        className="w-full border p-3 rounded-lg mb-4"
                    />

                    <input
                        type="password"
                        placeholder="Enter your password"
                        name="password"
                        onChange={handlechange}
                        required
                        className="w-full border p-3 rounded-lg mb-4"
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
                    >
                        Login
                    </button>

                </form>

                <p className="text-center mt-5 text-gray-600">
                    Don't have an account?
                </p>

                <button
                    onClick={() => navigate("/owner/register")}
                    className="w-full text-blue-600 font-semibold mt-2"
                >
                    Register
                </button>

            </div>
        </div>
    );
}

export default OwnerLogin;

