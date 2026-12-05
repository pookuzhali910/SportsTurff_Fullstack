
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";

function Login() {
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
                role: "player"
            });

            if (response.data.success === true) {
                alert("Login Successful");

                localStorage.setItem("token", response.data.token);

                navigate("/player/dashboard", {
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

                <h1 className="text-3xl font-bold text-center text-slate-900 mb-2">
                    Welcome Back
                </h1>

                <p className="text-center text-gray-500 mb-6">
                    Login to Continue to TurfNest
                </p>

                <form onSubmit={formsubmit}>

                    <div className="mb-5">
                        <label className="block mb-2 font-medium">Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            required
                            name="email"
                            onChange={handlechange}
                            className="w-full border rounded-lg p-3"
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block mb-2 font-medium">Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            required
                            name="password"
                            onChange={handlechange}
                            className="w-full border rounded-lg p-3"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700"
                    >
                        Login
                    </button>

                </form>

                <p className="text-center mt-5 text-gray-600">
                    Don't have an account?{" "}
                    <button
                        type="button"
                        onClick={() => navigate("/player/register")}
                        className="text-blue-600 font-semibold"
                    >
                        Register
                    </button>
                </p>

            </div>
        </div>
    );
}

export default Login;
