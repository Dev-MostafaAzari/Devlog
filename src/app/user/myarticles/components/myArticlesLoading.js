"use client";
import { motion } from "framer-motion";

const MyArticlesLoading = () => {
    return (
        <div className="UserRouteParent min-h-[600px] lg:min-h-full">
            <div className="w-full h-full flex flex-col gap-[10px]">
                <div className="w-full text-gray-500 text-2xl">
                    <h3>MyArticles</h3>
                </div>
                <hr className="border-gray-500/35"/>
                <section className="w-full min-h-[500px] md:min-h-[90%] relative">
                        <div className="w-full h-[90%] grid grid-cols-1 md:grid-cols-2 gap-[10px] md:gap-[20px] overflow-hidden">
                            <article className="flex flex-col gap-[5px] min-h-[400px] lg:min-h-[500px] shadow-gray-600/40 hover:shadow-gray-600/60 shadow-md transition-all duration-500 rounded-md h-[250px] overflow-hidden">
                                <motion.div initial={{ background: "linear-gradient(110deg , #a2ada9d7 30%, #ffffff 50%, #a2ada9d7 70%)", backgroundSize: "250% 100%" }} animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="w-full h-[200px] bg-blue-400 relative">
                                </motion.div>
                                <div className="grow flex flex-col gap-[10px]">
                                </div>
                            </article>
                            <article className="flex flex-col gap-[5px] min-h-[400px] lg:min-h-[500px] shadow-gray-600/40 hover:shadow-gray-600/60 shadow-md transition-all duration-500 rounded-md h-[250px] overflow-hidden">
                                <motion.div initial={{ background: "linear-gradient(110deg , #a2ada9d7 30%, #ffffff 50%, #a2ada9d7 70%)", backgroundSize: "250% 100%" }} animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="w-full h-[200px] bg-blue-400 relative">                                   
                                </motion.div>
                                <div className="grow flex flex-col gap-[10px]">
                                </div>
                            </article>
                            <article className="flex flex-col gap-[5px] min-h-[400px] lg:min-h-[500px] shadow-gray-600/40 hover:shadow-gray-600/60 shadow-md transition-all duration-500 rounded-md h-[250px] overflow-hidden">
                                <motion.div initial={{ background: "linear-gradient(110deg , #a2ada9d7 30%, #ffffff 50%, #a2ada9d7 70%)", backgroundSize: "250% 100%" }} animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="w-full h-[200px] bg-blue-400 relative">
                                </motion.div>
                                <div className="grow flex flex-col gap-[10px]">
                                </div>
                            </article>
                            <article className="flex flex-col gap-[5px] min-h-[400px] lg:min-h-[500px] shadow-gray-600/40 hover:shadow-gray-600/60 shadow-md transition-all duration-500 rounded-md h-[250px] overflow-hidden">
                                <motion.div initial={{ background: "linear-gradient(110deg , #a2ada9d7 30%, #ffffff 50%, #a2ada9d7 70%)", backgroundSize: "250% 100%" }} animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="w-full h-[200px] bg-blue-400 relative">
                                </motion.div>
                                <div className="grow flex flex-col gap-[10px]">
                                </div>
                            </article>
                            <article className="flex flex-col gap-[5px] min-h-[400px] lg:min-h-[500px] shadow-gray-600/40 hover:shadow-gray-600/60 shadow-md transition-all duration-500 rounded-md h-[250px] overflow-hidden">
                                <motion.div initial={{ background: "linear-gradient(110deg , #a2ada9d7 30%, #ffffff 50%, #a2ada9d7 70%)", backgroundSize: "250% 100%" }} animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="w-full h-[200px] bg-blue-400 relative">
                                </motion.div>
                                <div className="grow flex flex-col gap-[10px]">
                                </div>
                            </article>
                            <article className="flex flex-col gap-[5px] min-h-[400px] lg:min-h-[500px] shadow-gray-600/40 hover:shadow-gray-600/60 shadow-md transition-all duration-500 rounded-md h-[250px] overflow-hidden">
                                <motion.div initial={{ background: "linear-gradient(110deg , #a2ada9d7 30%, #ffffff 50%, #a2ada9d7 70%)", backgroundSize: "250% 100%" }} animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="w-full h-[200px] bg-blue-400 relative">
                                </motion.div>
                                <div className="grow flex flex-col gap-[10px]">
                                </div>
                            </article>
                        </div>
                </section>
            </div>
        </div>
    );
}
 
export default MyArticlesLoading;