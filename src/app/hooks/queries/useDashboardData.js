import { useQuery } from "@tanstack/react-query";
import { dashboardData } from "@/app/services/privateServices.js/articleServices";


export const DashboardData = ()=>{
    return useQuery({
        queryKey : ["Dashboard"],
        queryFn : dashboardData,
        refetchOnReconnect : true,
        staleTime : 1000 * 60 * 10,
        retry : false,
    })
}