"use client";

import ErrorHandle from "@/app/components/errorHandle";

const Error = ({error,reset}) => {
    return (
        <ErrorHandle error={error.message} reset={reset}/>
    );
}
 
export default Error;