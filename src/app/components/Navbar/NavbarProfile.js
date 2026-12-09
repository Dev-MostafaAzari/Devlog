"use client";
import Image from "next/image";
import Link from "next/link";
import ProfilePicLoading from "../Loading/ProfilePicLoading";
import { CircleUserRound } from "lucide-react";
import { userLoginMe } from "@/app/hooks/queries/useLoginMe";


const NavbarProfile = () => {
    const {data,isPending,isSuccess} = userLoginMe();

    return (
        <div className="flex-1 flex justify-left items-center">
            {isPending ? 
                <div className="w-[40px] h-[40px] rounded-[50%]">
                    <ProfilePicLoading/>
                </div>
                :
                (isSuccess ? 
                    <Link href={"/user"}>
                        {data.image ? 
                            <div className="relative w-[40px] h-[40px] overflow-hidden">
                                <Image src={`${process.env.NEXT_PUBLIC_API_URL_IMAGE}${data?.image}`} fill alt="profilePic" className="rounded-[50%] object-center"/>
                            </div>
                            :
                            <CircleUserRound size={40} color="#393646" strokeWidth={1}/>
                        }
                    </Link>
                    :
                    <Link href={"/login"} className="FormSubmitBtn hover:bg-blue-900">Login</Link>
                )
            }
        </div>
    );
}
 
export default NavbarProfile;