"use client";

import { motion } from "framer-motion";
import { innerCatToggle } from "../../redux/features/UiSlice";
import { useDispatch , useSelector } from "react-redux";
import Category from "./category";

const categoryDisplay = {
    open : {
        opacity : 1,
        display : "flex",
    },
    close : {
        opacity : 0,
        display : "none",
    }
}

const InnerCategory = () => {
    const {innerCatStatus} = useSelector(state => state.uiSlice);
    const dispatch = useDispatch();
    
    return (
        <div className="relative w-[150px] flex justify-end md:hidden">
            <button onClick={()=>dispatch(innerCatToggle())} className="border-[1px] max-w-[90%] border-gray-500/40 p-[5px] rounded-md text-slate-600">Categoryes</button>
            <motion.div onClick={()=>dispatch(innerCatToggle())} variants={categoryDisplay} initial={{opacity:0,display:"none"}} animate={innerCatStatus ? categoryDisplay.open : categoryDisplay.close} transition={{duration:0.5}} className="absolute w-full mt-[40px] flex-col p-[5px] gap-[10px] z-[986] bg-white border-[1px] border-gray-500/40 rounded-md">
                <Category/>
            </motion.div>
        </div>
    );
}
 
export default InnerCategory;