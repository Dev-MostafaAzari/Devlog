import Image from "next/image";
import AriticleSidebar from "./components/sidebar";
import Link from "next/link";
import { CalendarDays, ClockCheck } from "lucide-react";
import Pagination from "../components/pagination";
import { HydrationBoundary , QueryClient, dehydrate } from "@tanstack/react-query";
import { allArticles } from "../hooks/queries/useAllArticles";
import SearchBar from "../components/searchBar";
import InnerCategory from "../components/Category/innerCategory";

const Articles = async ({searchParams}) => {
    const searchData = await searchParams;
    const queryClient = new QueryClient();
    const {articles,currentPage,lastPage} = await queryClient.query(allArticles(searchData));
    return (
        <main className="MainContainer">
            <div className="w-full min-h-full md:flex md:flex-row xl:w-[1366px] xl:p-[10px]">
                <AriticleSidebar/>
                {/* ArticleContent */}
                <HydrationBoundary state={dehydrate(queryClient)}>
                    <section className="ArticlePageArticleContainer">
                        <section className="w-full flex items-center min-h-[200px] md:min-h-[300px] lg:min-h-[400px] relative">
                            <Image src={"/images/Articles.png"} fill sizes="100vw" className="object-center rounded-md" alt="Page"/>
                            <div className="z-10 flex flex-col justify-center w-[50%] h-full pl-[10px] md:pl-[20px]">
                                <span className="text-blue-700 font-bold text-[12px] md:text-[18px] lg:text-[22px]">Articles</span>
                                <h2 className="font-bold text-gray-800 text-[20px] md:text-[28px] lg:text-[32px]">All Articles</h2>
                                <p className="text-[12px] md:text-[18px] lg:text-[20px] text-gray-600/60">Expelore our latests articles about web development</p>
                                <div className="w-full md:hidden">
                                    <SearchBar/>
                                </div>
                            </div>
                        </section>
                        <div className="w-full flex justify-between items-center">
                            <span className="text-gray-700 font-medium text-[20px]">Articles</span>
                            <InnerCategory/>
                        </div>
                        <hr className="border-gray-500/50"/>
                        {articles.length?
                            <section className="w-full grow grid grid-cols-1 md:grid-cols-2 gap-[10px] md:gap-[20px] pb-[75px] relative">
                                {articles?.map(item => (
                                    <article key={item.id} className="flex flex-col gap-[5px] min-h-[400px] lg:min-h-[500px] shadow-gray-600/40 hover:shadow-gray-600/60 shadow-md transition-all duration-500 rounded-md h-[250px] overflow-hidden">
                                        <div className="w-full h-[200px] bg-blue-400 relative">
                                            <Image src={`${process.env.NEXT_PUBLIC_API_URL_ARTICLE_IMAGE}${item.image}`} fill sizes="100vw" className="object-cover" alt="cat"/>
                                        </div>
                                        <div className="grow flex flex-col gap-[10px]">
                                            <div className="w-full pl-[10px]">
                                                <span className="text-[#1565c0] p-[4px_10px] text-sm font-semibold bg-[#e3f2fd] rounded-lg">{item.category}</span>
                                            </div>
                                            <h2 className="font-bold text-[#1565c0] text-[20px] p-[0px_20px] truncate">{item.title}</h2>
                                            <p className="text-sm font-semibold text-[#5b6b80] leading-[1.7] line-clamp-2 lg:line-clamp-4 break-all pl-[20px] pr-[15px]">{item.description}</p>
                                            <div className="w-full flex grow justify-between items-end gap-[10px] p-[5px_3px] lg:p-[5px]">
                                                <div className="flex gap-[5px] text-[10px] lg:text-[14px]">
                                                    <span className="flex items-center gap-[3px] text-gray-600/60  font-sm"><CalendarDays width={15} height={15}/>10/2/2025</span>
                                                    <span className="flex items-center gap-[3px] text-gray-600/60  font-sm"><ClockCheck width={15} height={15}/>10 minute read</span>
                                                </div>
                                                <div className="flex">
                                                    <Link href={"/"} className="p-[7px_5px] lg:p-[7px_10px] text-[12px] lg:text-[14px] bg-[#2196f3] hover:bg-[#1976d2] text-amber-50 rounded-2xl">Read More</Link>
                                                </div>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                                <Pagination lastPage={lastPage} currentPage={currentPage} category={searchData.cat} search={searchData.search}/>
                            </section>
                            :
                            <div className="w-full min-h-[500px] flex justify-center items-center">
                                <h2 className="text-gray-500/80 font-medium md:text-[20px]">
                                    No Article Found
                                </h2>
                            </div>
                        }
                    </section>
                </HydrationBoundary>
            </div>
        </main>
    );
}
 
export default Articles;