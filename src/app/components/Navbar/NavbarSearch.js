import SearchBar from "@/app/components/searchBar";


const NavbarSearch = () => {
    return (
        <div className="flex-2 lg:flex-1 flex items-center gap-[5px] p-[5px] rounded-sm">
            <SearchBar/>
        </div>
    );
}
 
export default NavbarSearch;