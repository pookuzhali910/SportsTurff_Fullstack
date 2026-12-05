
import z from "zod";

export const playerRegisterSchema = z.object({
    name: z.string().min(3, "Name must contain atleast 3 letters"),
    email: z.string().email("Enter valid email"),
    password: z.string().min(8, "Password length should be atleast 8"),
    confirmPassword: z.string().min(8, "Confirm password"),
    age: z.coerce.number().min(18, "Age must be atleast 18"),
    gender: z.string().min(1, "Please select gender"),
    phone: z.string().length(10, "Enter valid 10 digit phone number")
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
});
