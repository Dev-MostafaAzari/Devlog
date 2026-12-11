"use client";
import { useSelector , useDispatch } from "react-redux";
import Image from "next/image";
import { CircleUserRound, Upload } from "lucide-react";
import ProfileLoading from "./components/ProfileLoading";
import {z} from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { UpdateUser } from "@/app/hooks/mutations/useUpdateUser";
import { userLoginMe } from "@/app/hooks/queries/useLoginMe";
import { OpenProfileEdit , CloseProfileEdit } from "@/app/redux/features/UiSlice";
import { useQueryClient } from "@tanstack/react-query";
import LoginRequired from "@/app/components/loginRequired";

const schema = z.object({
    firstname : z.string().min(3,"at least 3 charecters").max(20,"max 20 charecters").regex(/^[A-Za-z]+$/,"Only letters Allowed").optional().or(z.literal("")),
    lastname : z.string().min(3,"at least 3 charecters").max(20,"max 20 charecters").regex(/^[A-Za-z]+$/,"Only letters Allowed").optional().or(z.literal("")),
    email : z.string().email("invalid email").optional().or(z.literal("")),
    image : z.custom((files)=> files instanceof FileList).optional().transform((files)=>files?.[0]).refine((file)=> !file || file.size <= 5*1024*1024,"Image must be less than 5MB"),
    social_1 : z.string().regex(/^linkedin\.com(\/.*)?$/,"invalid link").optional().or(z.literal("")),
    social_2 : z.string().regex(/^github\.com(\/.*)?$/,"invalid link").optional().or(z.literal("")),
    social_3 : z.string().regex(/^instagram\.com(\/.*)?$/,"invalid link").optional().or(z.literal(""))
});



const Profile = () => {
    const queryClient = useQueryClient();
    const {data,isFetching,isLoading,isError} = userLoginMe();
    const {mutate} = UpdateUser()
    const {ProfileEdit} = useSelector(state => state.uiSlice);
    const {register,handleSubmit,reset,formState:{errors}} = useForm({resolver:zodResolver(schema)});
    const dispatch = useDispatch();
    const onSubmit = (data)=>{
        mutate(data,{
            onSuccess:()=>{
                queryClient.invalidateQueries({
                    queryKey:["User"],
                });
                dispatch(CloseProfileEdit());
            }
        })
        dispatch(CloseProfileEdit());
    }

    return (
        <>
            {isError ? 
                <div className="UserRouteParent">
                    <LoginRequired/>
                </div>
                :
                (!isLoading || !isFetching ? 
                    <>
                        <div className="UserRouteParent">
                            <form onSubmit={handleSubmit(onSubmit)} className={`w-full flex flex-col gap-[10px] [&_div]:w-full [&>div]:border-b-1 [&>div]:border-gray-400 ${ProfileEdit ? null : "[&_input]:bg-gray-300/60"}`}>
                                <div className="flex p-[10px]">
                                    <h2 className="text-[20px] font-medium">
                                        Personal Information
                                    </h2>
                                </div>
                                <div className="flex p-[10px] justify-between flex-col md:flex-row">
                                    <div className="flex gap-[10px]">
                                        {data?.image ?
                                            <div className="relative w-[100px]! rounded-[50%] overflow-hidden">
                                                <Image src={`${process.env.NEXT_PUBLIC_API_URL_IMAGE}${data?.image}`} fill sizes="100vw" alt="profilePic" className="object-center rounded-[50%]"/>
                                            </div>
                                            :
                                            <div className="w-[100px] h-[100px] rounded-[50%]">
                                                <CircleUserRound size={100} color="#393646" strokeWidth={1}/>
                                            </div>
                                        }
                                        <div className="flex flex-col justify-center p-[5px] [&_p]:text-center">
                                            <label className="flex justify-end md:justify-start text-[12px] lg:text-[16px]">
                                                <input {...register("image")} disabled={ProfileEdit ? undefined : true} type="file" accept="image/*" className="hidden"/>
                                                <p className="flex gap-[5px] items-center text-gray-700 p-[5px] bg-gray-300 rounded-md border-[1px] border-gray-400 cursor-pointer"><Upload/>Upload image</p>
                                            </label>
                                            <div className="flex justify-end md:justify-start p-[5px]">
                                                <p className="text-gray-400">Max: 5Mb</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex justify-end pr-[5px]">
                                        <div className="badge">
                                            <span>Member Since :</span>
                                            <span>{data?.createdAt.split("-")[0]}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col p-[10px] gap-[20px]">
                                    <h3 className="text-[16px] font-medium">
                                        BASIC INFO
                                    </h3>
                                    <div className="ProfileInputContainer">
                                        <div className="flex flex-col">
                                            <p>Username</p>
                                            <input type="text" className="bg-gray-300/60" disabled placeholder={`${data?.name ? data.name : "Username"}`}/>
                                        </div>
                                        <div className="flex flex-col">
                                            <p>FirstName<span>{errors.firstname?.message}</span></p>
                                            <input {...register("firstname")} type="text" disabled={ProfileEdit ? undefined : true} placeholder={`${data?.firstname ? data?.firstname : "Firstname"}`}/>
                                        </div>
                                        <div className="flex flex-col">
                                            <p>LastName<span>{errors.lastname?.message}</span></p>
                                            <input {...register("lastname")} type="text" disabled={ProfileEdit ? undefined : true} placeholder={`${data?.lastname ? data?.lastname : "Lastname"}`}/>
                                        </div>
                                    </div>
                                    <div className="ProfileInputContainer">
                                        <div className="flex flex-col">
                                            <p>Email<span>{errors.email?.message}</span></p>
                                            <input {...register("email")} type="text" disabled={ProfileEdit ? undefined : true} placeholder={`${data?.email ? data?.email : "example@gmail.com"}`}/>
                                        </div>
                                        <div className="flex flex-col">
                                            <p>Phone<span>{errors.mobile?.message}</span></p>
                                            <input  type="text" disabled className="bg-gray-300/60" placeholder={`${data?.mobile.substr(0,3)+"****"+data?.mobile.substr(data?.mobile.length-2)}`}/>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col p-[10px] gap-[20px]">
                                    <h3 className="text-[16px] font-medium">
                                        SOCIAL PROFILES
                                    </h3>
                                    <div className="ProfileInputContainer">
                                        <div className="flex flex-col">
                                            <p>LinkedIn<span>{errors.social_1?.message}</span></p>
                                            <input {...register("social_1")} type="text" disabled={ProfileEdit ? undefined : true} placeholder={`${data?.social_1 ? data?.social_1 : "linkedin.com/mostafaazari"}`}/>
                                        </div>
                                        <div className="flex flex-col">
                                            <p>GitHub<span>{errors.social_2?.message}</span></p>
                                            <input {...register("social_2")} type="text" disabled={ProfileEdit ? undefined : true} placeholder={`${data?.social_2 ? data?.social_2 : "github.com/dev-mostafaAzari"}`}/>
                                        </div>
                                        <div className="flex flex-col">
                                            <p>Instagram<span>{errors.social_3?.message}</span></p>
                                            <input {...register("social_3")} type="text" disabled={ProfileEdit ? undefined : true} placeholder={`${data?.social_3 ? data?.social_3 : "instagram.com/mostafaazari"}`}/>
                                        </div>
                                    </div>
                                </div>
                                <div className={`flex ${ProfileEdit ? "justify-between" : "justify-end"} p-[10px] gap-[20px] border-none`}>
                                    {ProfileEdit ? 
                                        <>
                                            <button type="reset" onClick={()=>{reset();dispatch(CloseProfileEdit())}} className="FormRestBtn">Cancel</button>
                                            <button type="submit" className="FormSubmitBtn hover:bg-blue-900">Save Changes</button>
                                        </>
                                        :
                                        <button type="button" onClick={()=>{dispatch(OpenProfileEdit())}} className="FormSubmitBtn hover:bg-blue-900">EditProfile</button>
                                    }
                                </div>
                            </form>
                        </div>
                    </>
                    :
                    <ProfileLoading/>
                )
            }
        </>
    );
}
 
export default Profile;