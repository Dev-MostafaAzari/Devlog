"use client";

import ErrorHandle from "@/app/components/errorHandle";


const Error = ({error,reset})=>{
    return(
        <ErrorHandle error={"somthing went wrong"} reset={reset}/>
    )
}

export default Error;