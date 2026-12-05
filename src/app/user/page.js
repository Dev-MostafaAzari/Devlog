import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import DashboardLoading from "./components/dashboardLoading";
import { Suspense } from "react";
import { privateRequest } from "../lib/axios";

//getting dashboard Data
const cookie = await cookies();
const accessToken = cookie.get("accessToken")?.value;
const getDashboardData = async ()=>{
    try {
        const response = await privateRequest.get("articles/me/dashboard",{headers:{Cookie : `accessToken=${accessToken}`}});
        return response.data;
    } catch (error) {
        console.log(error.response.data)
    } 
}

const Dashboard = async () => {
    const data = await getDashboardData();
    return (
        <div className="UserRouteParent">
            <Suspense fallback={<DashboardLoading/>}>
                <div className="w-full h-full flex flex-col gap-[10px] md:gap-[30px]">
                    <div className="w-full p-[10px]">
                        <h1 className="text-[30px]">Dashboard</h1>
                        <p className="text-gray-700 text-[20px]">Welcome back <span className="text-slate-900 font-medium">{data.userName}</span></p>
                    </div>
                    <div className="w-full p-[10px] gap-[10px] flex flex-col justify-evenly md:flex-row">
                        <div className="flex-1 flex flex-col justify-center items-center p-[10px] md:p-[30px] shadow-xs shadow-gray-500 rounded-md">
                            <span className="text-[18px] text-gray-500 font-medium">Total Articles</span>
                            <span className="text-[20px] text-gray-700 font-medium">{data.total}</span>
                        </div>
                        <div className="flex-1 flex flex-col justify-center items-center p-[10px] md:p-[30px]  shadow-xs shadow-gray-500 rounded-md">
                            <span className="text-[18px] text-gray-500 font-medium">Published</span>
                            <span className="text-[20px] text-gray-700 font-medium">{data.published}</span>
                        </div>
                        <div className="flex-1 flex flex-col justify-center items-center p-[10px] md:p-[30px]  shadow-xs shadow-gray-500 rounded-md">
                            <span className="text-[18px] text-gray-500 font-medium">Draft</span>
                            <span className="text-[20px] text-gray-700 font-medium">{data.drafted}</span>
                        </div>
                    </div>
                    <div className="w-full p-[10px] min-h-[400px]">
                        <div className="w-full h-full flex flex-col">
                            <div className="w-full flex justify-between items-center">
                                <h1 className="text-[20px]">Recent Articles</h1>
                                <Link href={"/"} className="text-blue-500 hover:text-blue-700">View All</Link>
                            </div>
                            <div className="RecentArticlesContainer">
                                {/* articles part */}
                                {data.recent.length ? 
                                    (data.recent.map((item)=>(
                                        <div key={item.id} className="w-full p-[10px] flex items-center">
                                            <div className="flex-1">
                                                <Image src={`${process.env.NEXT_PUBLIC_API_URL_ARTICLE_IMAGE}${item.image}`} width={50} height={50} sizes="100vw" alt="articlePic"/>
                                            </div>
                                            <div className="flex-2 overflow-hidden">
                                                <p>{item.title}</p>
                                            </div>
                                            <div className="flex-1 flex justify-end">
                                                <span className={`${item.state === "draft" ? "bg-gray-300" : "bg-amber-300" } p-[5px] rounded-lg text-[10px]`}>{item.state}</span>
                                            </div>
                                        </div>
                                    )))
                                :   
                                    <div className="w-full p-[10px] flex justify-center items-center min-h-[300px]">
                                        <p className="text-gray-500 w-full text-center">There are no article</p>
                                    </div>
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </Suspense>
        </div>
        
    );
}
 
export default Dashboard;