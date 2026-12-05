"use client";
import { loginUser } from "@/app/redux/features/LoginSlice";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useDispatch , useSelector } from "react-redux";
import ProfilePicLoading from "../Loading/ProfilePicLoading";
import { CircleUserRound } from "lucide-react";


const NavbarProfile = () => {
    const {isRegistered} = useSelector(state => state.registerSlice);
    const {data , loading ,isLogedIn} = useSelector(state => state.loginSlice);
    const {isUserEdited} = useSelector(state => state.userSlice);
    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(loginUser())
    },[isRegistered,isLogedIn,isUserEdited])

    return (
        <div className="flex-1 flex justify-left items-center">
            {loading ? 
                <div className="w-[40px] h-[40px] rounded-[50%]">
                    <ProfilePicLoading/>
                </div>
                :
                (isLogedIn ? 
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