"use client";

import Link from "next/link";
import {useSearchParams} from "next/navigation";

const Category = () => {
    const params = useSearchParams();
    const cat = params.get("cat");
    const search = params.get("search");
    const categoryes = [{id:1,title:"All Articles",link:"/articles?cat=all&page=1",category:"all"},{id:2,title:"JavaScript",link:"/articles?cat=JavaScript&page=1",category:"JavaScript"},
        {id:3,title:"React",link:"/articles?cat=Reactjs&page=1",category:"Reactjs"},{id:4,title:"NextJs",link:"/articles?cat=Nextjs&page=1",category:"Nextjs"},{id:5,title:"Backend",link:"/articles?cat=backend&page=1",category:"backend"}
    ]
    return (
        <div className="w-full flex flex-col gap-[5px]">
           {categoryes.map(item => (
                <Link key={item.id} className={`rounded-lg px-4 py-2.5 text-sm lg:text-medium font-medium text-blue-900 transition duration-200 hover:text-blue-700 ${cat == item.category ? "bg-blue-400/40" : ""} `} href={`${item.link}${search?.length ? `&search=${search}`:""}`}>{item.title}</Link>
            ))}
        </div>
    );
}
 
export default Category;