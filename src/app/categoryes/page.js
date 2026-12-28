import Image from "next/image";
import Link from "next/link";

const Categoryes = () => {
    return (
        <div className="MainContainer">
            <section className="w-full min-h-full xl:w-[1366px] flex flex-col gap-[10px] ">
                <h2 className="w-full text-center p-[10px] font-semibold lg:text-lg text-slate-700">Categoryes</h2>
                <div className="w-full min-h-[600px] grow grid grid-cols-2 xl:grid-cols-3 gap-[5px]">
                    <Link href={"/articles?cat=JavaScript"} className="w-full min-h-full flex flex-col rounded-2xl border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-4 shadow-md shadow-blue-100/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/70">
                        <div className="relative flex-4">
                            <Image src={"/images/javascript.webp"} alt="js" fill className="h-48 w-full rounded-xl object-cover"/>
                        </div>
                        <h2 className="flex-1 text-center text-lg font-bold leading-8 text-blue-950">
                            Javascript
                        </h2>
                    </Link>
                    <Link href={"/articles?cat=Reactjs"} className="w-full min-h-full flex flex-col rounded-2xl border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-4 shadow-md shadow-blue-100/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/70">
                        <div className="relative flex-4">
                            <Image src={"/images/reactjs.webp"} alt="js" fill className="h-48 w-full rounded-xl object-cover"/>
                        </div>
                        <h2 className="flex-1 text-center text-lg font-bold leading-8 text-blue-950">
                            ReactJs
                        </h2>
                    </Link>
                    <Link href={"/articles?cat=Nextjs"} className="w-full min-h-full flex flex-col rounded-2xl border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-4 shadow-md shadow-blue-100/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/70">
                        <div className="relative flex-4">
                            <Image src={"/images/nextjs.webp"} alt="js" fill className="h-48 w-full rounded-xl object-cover"/>
                        </div>
                        <h2 className="flex-1 text-center text-lg font-bold leading-8 text-blue-950">
                            NextJs
                        </h2>
                    </Link>
                    <Link href={"/articles?cat=backend"} className="w-full min-h-full flex flex-col rounded-2xl border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-4 shadow-md shadow-blue-100/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/70">
                        <div className="relative flex-4">
                            <Image src={"/images/database.webp"} alt="js" fill className="h-48 w-full rounded-xl object-cover"/>
                        </div>
                        <h2 className="flex-1 text-center text-lg font-bold leading-8 text-blue-950">
                            Database
                        </h2>
                    </Link>
                </div>
            </section>
            
        </div>
    );
}
 
export default Categoryes;