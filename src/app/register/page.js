"use client";
import Image from "next/image";
import {z} from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import SignInLoading from "../components/Loading/SignInLoading";
import { RegisterUser } from "../hooks/mutations/useRegisterUser";
import Alert from "../components/Alert/alert";
import SuccessAlert from "../components/Alert/successAlert";
import { userLoginMe } from "../hooks/queries/useLoginMe";


const schema = z.object({
    name : z.string().min(3,"Username must be at least 3 charecters").regex(/^[a-zA-Z]+[0-9]+$/, "Username must contain letters and number"),
    mobile : z.string().min(10,"phone number length must be at least 10 ").max(11,"max 11").regex(/^[0-9]+$/,"must contains only numbers"),
    password : z.string().min(6,"password length must be at least 6 "),
    confirmPassword : z.string(),
}).refine((data)=> data.password === data.confirmPassword , {
    message : "password do not match",
    path : ["confirmPassword"]
});

const Register = () => {
    const user = userLoginMe();
    const {mutate,data,isSuccess,isPending,isError,error} = RegisterUser();
    const {register , handleSubmit , formState:{errors}} = useForm({resolver:zodResolver(schema)});
    const router = useRouter();
    const onSubmit =(data)=>{
        mutate(data,{
            onSuccess:()=>{
                setTimeout(()=>{
                    router.replace("/login")
                },3000)
            }
        })
    }

    return (
        <div className="MainContainer">
            <div className="w-full h-full p-[30px] xl:w-[1366px]">
                {isError ? <Alert ErrorMessage={error}/> : (isSuccess ? <SuccessAlert message={data}/> : null)}
                <div className="w-full h-full flex justify-center items-center flex-col lg:flex-row">
                    <div className="w-full h-full hidden flex-2 xl:flex-2 rounded-md overflow-hidden md:flex">
                        <Image src={"/images/register.jpg"}  quality={100} width={100} height={100} sizes="100vw" alt="pic" className="FormImage"/>
                    </div>
                    <div className="w-full h-full flex md:flex-2 flex-col gap-[10px] justify-center p-[10px]">
                        <div className="TitlesContainer">
                            <h1>Sign Up</h1>
                            <h2>Create your account</h2>
                        </div>
                        <form onSubmit={handleSubmit(onSubmit)} className="w-full h-full flex-3 flex flex-col gap-[5px]">
                            <div className="FormInputContainers">
                                <label>
                                    Username
                                </label>
                                <input {...register("name")} type="text" className="FormInputsStyle" placeholder="Enter Username"/>
                                <span>{errors.name?.message}</span>
                            </div>
                            <div className="FormInputContainers">
                                <label>
                                    Phone Number
                                </label>
                                <input {...register("mobile")} type="text" className="FormInputsStyle" placeholder="Enter Mobile"/>
                                <span>{errors.mobile?.message}</span>
                            </div>
                            <div className="FormInputContainers">
                                <label>
                                    Password
                                </label>
                                <input {...register("password")} type="password" className="FormInputsStyle" placeholder="Enter Password"/>
                                <span>{errors.password?.message}</span>
                            </div>
                            <div className="FormInputContainers">
                                <label>
                                    Confirm Password
                                </label>
                                <input {...register("confirmPassword")} type="password" className="FormInputsStyle" placeholder="Confirm Password"/>
                                <span>{errors.confirmPassword?.message}</span>
                            </div>
                            {user.isSuccess || user.isPending ? 
                                <div className="flex justify-center items-center p-[10px]">
                                    <span className={`FormSubmitBtn w-[130px] h-[45px] bg-blue-600/60 text-center cursor-default`}>Sign Up</span>
                                </div>   
                                :
                                <div className="flex justify-center items-center p-[10px]">
                                    <button disabled={isPending ? true : false}  type="submit" className={`FormSubmitBtn w-[130px] h-[45px] ${isPending ? "" : "hover:bg-blue-900"}`}>{isPending ? <SignInLoading/> : "Sign Up"}</button>
                                </div>
                            }
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
 
export default Register;