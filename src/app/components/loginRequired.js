"use client";

import Link from "next/link";

const LoginRequired = () => {
    return (
        <div className="w-full min-h-[500px] flex flex-col justify-center items-center gap-6 bg-gradient-to-b from-white to-blue-50 px-4">
            <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
            </div>
            <h2 className="text-lg md:text-xl font-medium text-slate-700 text-center max-w-xs leading-relaxed">
                You need to login to access this page
            </h2>
            <Link href={"/login"} className="px-8 py-3 rounded-full bg-blue-600 text-white text-sm font-medium shadow-md shadow-blue-200/60 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-300/60 active:scale-[0.97] transition-all duration-200 cursor-pointer">
                Login
            </Link>
        </div>
    );
}
 
export default LoginRequired;