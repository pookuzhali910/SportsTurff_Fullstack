
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ownerRegisterSchema } from "../../components/FormSchema/ownerRegisterSchema";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";

function OwnerRegister() {
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(ownerRegisterSchema)
    });

    const onSubmit1 = async (data) => {
        try {
            const { confirmPassword, ...registerdata } = data;

            const response = await API.post("/api/users/register", {
                ...registerdata,
                role: "owner"
            });

            if (response.data.success === true) {
                alert("Owner Registration Successful");
                navigate("/owner/login");
            }

        } catch (error) {
            console.log(error.response?.data || error.message);
            alert(error.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4 py-8">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
                <h1 className="text-3xl font-bold text-center mb-2">TurfNest</h1>

                <p className="text-gray-500 text-center mb-6">
                    Create your TurfNest owner account
                </p>

                <form onSubmit={handleSubmit(onSubmit1)}>

                    <input type="text" placeholder="Enter your name" {...register("name")} className="w-full border p-3 rounded-lg mb-2" />
                    <p className="text-red-500 text-sm">{errors.name?.message}</p>

                    <input type="email" placeholder="Enter your email" {...register("email")} className="w-full border p-3 rounded-lg mb-2" />
                    <p className="text-red-500 text-sm">{errors.email?.message}</p>

                    <input type="text" placeholder="Enter phone number" {...register("phone")} className="w-full border p-3 rounded-lg mb-2" />
                    <p className="text-red-500 text-sm">{errors.phone?.message}</p>

                    <input type="text" placeholder="Enter business / turf name" {...register("businessName")} className="w-full border p-3 rounded-lg mb-2" />
                    <p className="text-red-500 text-sm">{errors.businessName?.message}</p>

                    <input type="password" placeholder="Enter password" {...register("password")} className="w-full border p-3 rounded-lg mb-2" />
                    <p className="text-red-500 text-sm">{errors.password?.message}</p>

                    <input type="password" placeholder="Confirm password" {...register("confirmPassword")} className="w-full border p-3 rounded-lg mb-4" />
                    <p className="text-red-500 text-sm">{errors.confirmPassword?.message}</p>

                    <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700">
                        Register
                    </button>

                </form>

                <p className="text-center mt-5 text-gray-600">
                    Already have an account?
                </p>

                <button onClick={() => navigate("/owner/login")} className="w-full text-blue-600 font-semibold mt-2">
                    Login
                </button>

            </div>
        </div>
    );
}

export default OwnerRegister;
