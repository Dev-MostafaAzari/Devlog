"use client";

import ErrorHandle from "../components/errorHandle";

const Error = ({error,reset}) => {
    return (
        <ErrorHandle error={"Somthing went wrong!"} reset={reset}/>
    );
}
 
export default Error;