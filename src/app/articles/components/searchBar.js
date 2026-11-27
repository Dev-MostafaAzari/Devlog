"use client";

import { Search } from "lucide-react";

const SearchBar = () => {
    return (
        <form className="w-full flex border-gray-600/50 border-[1px] bg-blue-300/25 rounded-md overflow-hidden">
            <button type="button" className="cursor-pointer hover:bg-gray-400/40 p-[10px] border-r-[1px] border-gray-500/40"><Search width={20} height={20}/></button>
            <input type="text" className="p-[10px] grow outline-none" placeholder="Search Article..."/>
        </form>
    );
}
 
export default SearchBar;