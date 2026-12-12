"use client";
import LoginRequired from "../../components/loginRequired";
import { userLoginMe } from "../../hooks/queries/useLoginMe";

const UserLoginGuard = ({children}) => {
    const {isError,isPending} = userLoginMe();
    return (
        <>
        {isError || isPending ? 
            <LoginRequired/>
            :
            (children)
        }
        </>
    );
}
 
export default UserLoginGuard;