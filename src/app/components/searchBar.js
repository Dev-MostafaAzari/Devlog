"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";

const SearchBar = () => {
    const params = useSearchParams();
    const cat = params.get("cat");
    const [search , setSearch] = useState("");
    return (
        <div className="w-full flex border-gray-600/50 border-[1px] text-xs md:text-medium bg-blue-300/25 rounded-md overflow-hidden">
            <Link href={`/articles?search=${search}${cat ? `&cat=${cat}` : "&cat=all"}`} onClick={()=>{setSearch("")}} className="cursor-pointer hover:bg-gray-400/40 p-[5px] md:p-[10px] text-slate-600 border-r-[1px] border-gray-500/40"><Search width={20} height={20}/></Link>
            <input type="text" value={search} onChange={(e)=>{setSearch(e.target.value.trim())}} className="p-[5px] md:p-[10px] grow outline-none" placeholder="Search Article..."/>
        </div>
    );
}
 
export default SearchBar;