"use client";
import { motion } from "framer-motion";


const SuccessAlert = ({message}) => {
    return (
        <motion.div id="alert" initial={{opacity:1}} animate={{opacity:0,display:"none"}} transition={{duration:1,delay:2}} className="block fixed h-[100vh] lg:h-full inset-0 z-50">
            <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm "></div>
            <motion.div initial={{y:"20px"}} animate={{y:0}} transition={{type:"spring",stiffness:300}} className="relative w-full h-full flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-xl shadow-emerald-100 max-w-sm w-full p-8 flex flex-col items-center gap-5 text-center">
                    <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center">
                        <svg className="w-7 h-7 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <h3 className="text-lg font-semibold text-slate-800">Operation Successful!</h3>
                        <p className="text-sm text-slate-500 leading-relaxed">
                            Your changes have been saved successfully.
                        </p>
                    </div>
                </div>
            </motion.div>
        </motion.div>
  
    );
}
 
export default SuccessAlert;