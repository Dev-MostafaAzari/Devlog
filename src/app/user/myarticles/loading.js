import MyArticlesLoading from "./components/myArticlesLoading";

export default function Loading (){
    return (
        <div className="UserRouteParent min-h-[600px] md:min-h-[700px]">
            <div className="w-full flex flex-col gap-[10px]">
                <div className="w-full text-gray-500 text-2xl">
                    <h3>MyArticles</h3>
                </div>
                <hr className="border-gray-500/35"/>
                <MyArticlesLoading/>
            </div>
        </div>
    );
}
 
