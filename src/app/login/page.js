"use client";
import SignInLoading from "../components/Loading/SignInLoading";
import Image from "next/image";
import Link from "next/link";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { loginUserWithPass } from "../hooks/mutations/useLoginUser";
import { useForm } from "react-hook-form";
import Alert from "../components/Alert/alert";
import SuccessAlert from "../components/Alert/successAlert";
import { userLoginMe } from "../hooks/queries/useLoginMe";

const UserLogin = () => {
    const queryClient = useQueryClient();
    const router = useRouter();
    const {register,handleSubmit} = useForm();
    const {data,isSuccess,isPending,isError,error,mutate} = loginUserWithPass();
    const user = userLoginMe();
    const onSubmit = (data)=>{
        mutate(data,{
            onSuccess : ()=>{
                queryClient.invalidateQueries({
                    queryKey:["User"]
                });
                setTimeout(()=>{
                    router.replace("/");
                },3000)
            }
        });
    }
    
    return (
        <div className="MainContainer">
            <div className="w-full h-full p-[30px] xl:w-[1366px] relative">
                {isError ? <Alert ErrorMessage={error}/> : (isSuccess ? <SuccessAlert message={data}/> : null)}
                <div className="w-full h-full flex justify-center items-center flex-col lg:flex-row">
                    <div className="w-full h-full hidden flex-2 xl:flex-2 rounded-md overflow-hidden md:flex items-center">
                        <Image src={"/images/login.jpg"}  quality={100} width={100} height={100} sizes="100vw" alt="pic" className="FormImage"/>
                    </div>
                    <div className="w-full h-full flex md:flex-2 flex-col gap-[10px] justify-center p-[10px]">
                        <div className="TitlesContainer">
                            <h1>Login</h1>
                            <h2>Sign in to your account to continue</h2>
                        </div>
                        <form onSubmit={handleSubmit(onSubmit)} className="w-full h-full flex-3 md:flex-2 flex flex-col gap-[5px]">
                            <div className="FormInputContainers">
                                <label>
                                    Phone Number
                                </label>
                                <input type="text" {...register("mobile")} className="FormInputsStyle" placeholder="Phone Number" required/>
                            </div>
                            <div className="FormInputContainers">
                                <label>
                                    Password
                                </label>
                                <input type="password" {...register("password")} className="FormInputsStyle" placeholder="Password" required/>
                            </div>
                            <div className="flex justify-end items-center p-[10px]">
                               <Link className="text-blue-500 hover:text-blue-600" href={"/register"}>Create your Account</Link>
                            </div>
                            {user.isSuccess || user.isPending ? 
                                <div className="flex justify-center items-center p-[10px]">
                                    <span className={`FormSubmitBtn w-[130px] h-[45px] bg-blue-600/60 text-center cursor-default`}>Login</span>
                                </div>
                                :
                                <div className="flex justify-center items-center p-[10px]">
                                    <button disabled={isPending ? true : false}  type="submit" className={`FormSubmitBtn w-[130px] h-[45px]  ${isPending ? "" : "hover:bg-blue-900"}`}>{isPending ? <SignInLoading/> : "Login"}</button>
                                </div>
                            }
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
 
export default UserLogin;