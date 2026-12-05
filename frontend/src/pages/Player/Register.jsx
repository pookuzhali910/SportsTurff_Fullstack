
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { playerRegisterSchema } from "../../components/FormSchema/playerRegisterSchema";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";

function Register() {
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(playerRegisterSchema)
    });

    const onSubmit1 = async (data) => {
        try {
            const { confirmPassword, ...registerdata } = data;

            const response = await API.post("/api/users/register", {
                ...registerdata,
                role: "player"
            });

            if (response.data.success === true) {
                alert("Player Registration Successful");
                navigate("/player/login");
            } else {
                console.log(response.data);
            }

        } catch(error) {
            console.log(error.response?.data || error.message);
            alert(error.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4 py-8">
            <div className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-lg">

                <h1 className="text-3xl font-bold text-center text-slate-900 mb-2">
                    TurfNest
                </h1>

                <p className="text-center text-gray-500 mb-6">
                    Create your TurfNest player account
                </p>

                <form onSubmit={handleSubmit(onSubmit1)}>

                    <div className="mb-4">
                        <label className="block mb-1 font-medium">Full Name</label>
                        <input type="text" placeholder="Enter your name" {...register("name")} className="w-full border rounded-lg p-3"/>
                        <p className="text-red-500 text-sm">{errors.name?.message}</p>
                    </div>

                    <div className="mb-4">
                        <label className="block mb-1 font-medium">Email</label>
                        <input type="email" placeholder="Enter your email" {...register("email")} className="w-full border rounded-lg p-3"/>
                        <p className="text-red-500 text-sm">{errors.email?.message}</p>
                    </div>

                    <div className="mb-4">
                        <label className="block mb-1 font-medium">Phone Number</label>
                        <input type="tel" placeholder="Enter your phone number" {...register("phone")} className="w-full border rounded-lg p-3"/>
                        <p className="text-red-500 text-sm">{errors.phone?.message}</p>
                    </div>

                    <div className="mb-4">
                        <label className="block mb-1 font-medium">Age</label>
                        <input type="number" placeholder="Enter your age" {...register("age")} className="w-full border rounded-lg p-3"/>
                        <p className="text-red-500 text-sm">{errors.age?.message}</p>
                    </div>

                    <div className="mb-4">
                        <label className="block mb-1 font-medium">Gender</label>
                        <select {...register("gender")} className="w-full border rounded-lg p-3">
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Prefer not to say">Prefer not to say</option>
                        </select>
                        <p className="text-red-500 text-sm">{errors.gender?.message}</p>
                    </div>

                    <div className="mb-4">
                        <label className="block mb-1 font-medium">Password</label>
                        <input type="password" placeholder="Enter your password" {...register("password")} className="w-full border rounded-lg p-3"/>
                        <p className="text-red-500 text-sm">{errors.password?.message}</p>
                    </div>

                    <div className="mb-6">
                        <label className="block mb-1 font-medium">Confirm Password</label>
                        <input type="password" placeholder="Confirm your password" {...register("confirmPassword")} className="w-full border rounded-lg p-3"/>
                        <p className="text-red-500 text-sm">{errors.confirmPassword?.message}</p>
                    </div>

                    <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700">
                        Register
                    </button>

                </form>

                <p className="text-center mt-5 text-gray-600">
                    Already have an account?{" "}
                    <button type="button" onClick={() => navigate("/player/login")} className="text-blue-600 font-semibold">
                        Login
                    </button>
                </p>

            </div>
        </div>
    );
}

export default Register;
