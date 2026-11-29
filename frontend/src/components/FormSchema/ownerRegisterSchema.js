
import z from "zod";

export const ownerRegisterSchema = z.object({
    name: z.string().min(3, "Name must contain atleast 3 letters"),
    email: z.string().email("Enter valid email"),
    password: z.string().min(8, "Password length should be atleast 8"),
    confirmPassword: z.string().min(8, "Confirm password"),
    phone: z.string().min(10, "Enter valid phone number").max(10, "Enter valid phone number"),
    businessName: z.string().min(3, "Enter valid turf name")
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
});
