"use client";

import Link from "next/link";
import {useSearchParams} from "next/navigation";

const Category = () => {
    const params = useSearchParams();
    const categoryes = [{id:1,title:"All Articles",link:"/articles?cat=all",category:"cat=all"},{id:2,title:"JavaScript",link:"/articles?cat=js",category:"cat=js"},
        {id:3,title:"React",link:"/articles?cat=react",category:"cat=react"},{id:4,title:"NextJs",link:"/articles?cat=next",category:"cat=next"},{id:5,title:"Backend",link:"/articles?cat=back",category:"cat=back"}
    ]
    return (
        <div className="w-full flex flex-col gap-[5px]">
           {categoryes.map(item => (
                <Link key={item.id} className={`rounded-lg px-4 py-2.5 text-sm lg:text-medium font-medium text-blue-900 transition duration-200 hover:text-blue-700 ${params.toString() == item.category ? "bg-blue-400/40" : ""} `} href={item.link}>{item.title}</Link>
            ))}
        </div>
    );
}
 
export default Category;