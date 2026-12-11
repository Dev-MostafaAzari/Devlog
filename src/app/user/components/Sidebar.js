"use client";
import { icons, LogOut } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LogOutUser } from "@/app/hooks/mutations/useLogOut";
import { useQueryClient } from "@tanstack/react-query";

const Sidebar = () => {
    const queryClient = useQueryClient();
    const {mutate} = LogOutUser();
    const router = useRouter();
    const path = usePathname();
    const [pathName , setPathName] = useState(path);
    useEffect(()=>{
        setPathName(path)
    },[path,router])
    const sidebarLinks = [{title:"Dashboard",link:"/user",path:"/user",icon:"LayoutDashboard"},{title:"My Articles",link:"/user/myarticles?page=1",path:"/user/myarticles",icon:"LibraryBig"}
        ,{title:"Add Article",link:"/user/addarticle",path:"/user/addarticle",icon:"SquarePlus"},{title:"Profile",link:"/user/profile",path:"/user/profile",icon:"User"}
    ]; // sidebar Links
    const logOutHandle = ()=>{
        mutate(undefined,{
            onSuccess: async ()=>{
                console.log("Logging out")
                await queryClient.invalidateQueries({
                    queryKey:["User"]
                });
                await queryClient.invalidateQueries({
                    queryKey:["Dashboard"]
                });
                router.replace("/")
            }
        })
    }

    return (
        <div className="w-full flex flex-col p-[10px] overflow-scroll md:scrollbar-none">
            <div className="w-full flex flex-col flex-3 gap-[10px]">
                {sidebarLinks.map((item) => {
                    const Icon = icons[item.icon];
                    return(
                        <div key={item.title} className="w-full flex justify-start items-center gap-[10px] p-[10px]">
                            <Link className={`font-medium w-full h-full flex gap-[10px] items-center p-[10px] rounded-md ${pathName === item.path ? "bg-blue-600 text-white":"bg-gray-200 text-gray-500"}`} href={item.link}>
                                <Icon strokeWidth={2} width={30} height={30}/>
                                <span>{item.title}</span>
                            </Link>
                        </div>
                    )
                })}
            </div>
            <div className="w-full flex flex-2 xl:flex-1">
                <div className="w-full flex justify-start items-start pl-[10px] text-red-500">
                    <div className="flex flex-row justify-start items-center gap-[10px]">
                        <button onClick={logOutHandle} className="font-medium flex gap-[10px] items-center cursor-pointer"><LogOut strokeWidth={2} width={30} height={30}/>Logout</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
 
export default Sidebar;