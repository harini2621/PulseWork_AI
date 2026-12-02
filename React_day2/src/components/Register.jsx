
import {useForm} from 'react-hook-form'
import Header from './Header'
import {z} from "zod"
import {zodResolver} from "@hookform/resolvers/zod"

const schema = z.object({
    name: z.string().min(3,"Minimum 3 characters required"),
    email: z.string().email("Enter valid email"),
    password: z.string().min(6,"Minimum 6 characters required"),
    confirmPassword: z.string(),
    age: z.coerce.number().min(18,"Age must be above 18"),
    phone: z.string().regex(/^[0-9]{10}$/,"Enter valid phone number"),
    gender: z.string().min(1,"Select your gender")
}).refine((data)=>{
    return data.password === data.confirmPassword
},{
    message:"Password does not match",
    path:["confirmPassword"]
})

function Register(){
    let{
        register,
        handleSubmit,
        formState:{errors}
    }=useForm(
        { resolver:zodResolver(schema)}
    );

    function registerUser(data){
        console.log(data);
        alert("User Registered Successfully" )
    }

    return(
        <>
        <Header/>
        <div className="register-page">
            <div className="register-box">

                <h1>Register</h1>

                <form onSubmit={handleSubmit(registerUser)}>

                    <input type="text" placeholder="Enter Name" {...register("name")}/>
                    <p>{errors.name?.message}</p>

                    <input type="email" placeholder="Enter Email" {...register("email")}/>
                    <p>{errors.email?.message}</p>

                    <input type="password" placeholder="Enter Password" {...register("password")}/>
                    <p>{errors.password?.message}</p>

                    <input type="password" placeholder="Confirm Password" {...register("confirmPassword")}/>
                    <p>{errors.confirmPassword?.message}</p>

                    <input type="number" placeholder="Enter Age" {...register("age")}/>
                    <p>{errors.age?.message}</p>

                    <input type="tel" placeholder="Enter Phone Number" {...register("phone")}/>
                    <p>{errors.phone?.message}</p>

                    <select {...register("gender")}>
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                    <p>{errors.gender?.message}</p>

                    <button type="submit">Register</button>

                </form>
            </div>
        </div>
        </>
    );
}

export default Register;
