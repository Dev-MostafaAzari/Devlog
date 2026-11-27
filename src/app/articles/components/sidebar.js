import { LayoutDashboard } from "lucide-react";
import SearchBar from "./searchBar";
import Category from "./category";

const AriticleSidebar = () => {
    return (
        <div className="ArticlePageSidebar">
            <SearchBar/>
            <section className="w-full flex flex-col gap-[10px]">
                <h2 className="text-[20px] text-gray-700 font-medium flex items-center gap-[3px]"><LayoutDashboard width={20} height={20}/>Categorys</h2>
                <Category/>
            </section>
        </div>
    );
}
 
export default AriticleSidebar;