"use client";
import LoginRequired from "../../components/loginRequired";
import { userLoginMe } from "../../hooks/queries/useLoginMe";

const UserLoginGuard = ({children}) => {
    const {isError} = userLoginMe();
    return (
        <>
        {isError ? 
            <LoginRequired/>
            :
            (children)
        }
        </>
    );
}
 
export default UserLoginGuard;