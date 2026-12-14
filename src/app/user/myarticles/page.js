import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import Pagination from "@/app/components/pagination";
import { dehydrate , QueryClient ,HydrationBoundary } from "@tanstack/react-query";
import { MyArticles } from "@/app/hooks/queries/useMyArticles";
import { CalendarDays, ClockCheck } from "lucide-react";

const MyArticle = async ({searchParams}) => {
    const cookie = await cookies();
    const accessToken = cookie.get("accessToken")?.value;
    const {page} = await searchParams;
    const queryClient = new QueryClient();
    const data = await queryClient.query(MyArticles({page,accessToken}));
    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            <div className="UserRouteParent min-h-[600px] lg:min-h-full">
                <div className="w-full h-full flex flex-col gap-[10px]">
                    <div className="w-full text-gray-500 text-2xl">
                        <h3>MyArticles</h3>
                    </div>
                    <hr className="border-gray-500/35"/>
                    <section className="w-full min-h-[500px] md:min-h-[90%] relative">
                        {data?.articles.length ?
                            <div className="w-full h-[90%] grid grid-cols-1 md:grid-cols-2 gap-[10px] md:gap-[20px] overflow-scroll overflow-x-hidden md:scrollbar-thin p-[10px]">
                                {data?.articles.map(item =>(
                                    <article key={item.id} className="flex flex-col gap-[5px] min-h-[400px] lg:min-h-[500px] shadow-gray-600/40 hover:shadow-gray-600/60 shadow-md transition-all duration-500 rounded-md h-[250px] overflow-hidden">
                                        <div className="w-full h-[200px] bg-blue-400 relative">
                                            <Image src={`${process.env.NEXT_PUBLIC_API_URL_ARTICLE_IMAGE}${item.image}`} fill sizes="100vw" className="object-cover" alt="cat"/>
                                        </div>
                                        <div className="grow flex flex-col gap-[10px]">
                                            <div className="w-full pl-[10px]">
                                                <span className="text-[#1565c0] p-[4px_10px] text-sm font-semibold bg-[#e3f2fd] rounded-lg">{item.category}</span>
                                            </div>
                                            <h2 className="font-bold text-[#1565c0] text-[20px] p-[0px_20px] truncate">{item.title}</h2>
                                            <p className="text-sm font-semibold text-[#5b6b80] leading-[1.7] line-clamp-2 lg:line-clamp-4 break-all pl-[20px] pr-[15px]">sdasdasdadadhdghagdhjgahjdgjashdghasdgdssdadajsdajdkjahdkjahdkjhaskdjhakjdhkajsdhkjahsdkjahsdkjahsdkjahsdkjhakdjdsjkahdkjhakdjhaksdjhkajdhkasjdjdhsakjdhkajdhkajsdhkajsdhjahsdkajsdhkjsahdkjasdadasdasdadasdasda</p>
                                            <div className="w-full flex grow justify-between items-end gap-[10px] p-[5px_3px] lg:p-[5px]">
                                                <div className="flex gap-[5px] text-[10px] lg:text-[14px]">
                                                    <span className="flex items-center gap-[3px] text-gray-600/60  font-sm"><CalendarDays width={15} height={15}/>{(item.createdAt).split("T")[0]}</span>
                                                </div>
                                                <div className="flex">
                                                    <Link href={"/"} className="p-[7px_5px] lg:p-[7px_10px] text-[12px] lg:text-[14px] bg-[#2196f3] hover:bg-[#1976d2] text-amber-50 rounded-2xl">Read More</Link>
                                                </div>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                                <Pagination lastPage={data?.lastPage} currentPage={data?.currentPage}/>
                            </div>
                            :
                            <div className="w-full h-[500px] flex justify-center items-center">
                                <p className="text-gray-500/80 font-medium md:text-[20px]">No Article Found</p>
                            </div>
                        }
                    </section>
                </div>
            </div>
        </HydrationBoundary>
    );
}
 
export default MyArticle;