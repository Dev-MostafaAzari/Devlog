"use client";

import Tiptap from "@/app/user/addarticle/components/TitTap";
import { FileText, Globe, ImagePlus, LayoutGridCircles, PencilLine } from "lucide-react";
import { useState } from "react";
import {z} from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreatArticle } from "@/app/hooks/mutations/useCreateArticle";
import { useQueryClient } from "@tanstack/react-query";
import SuccessAlert from "@/app/components/Alert/successAlert";
import Alert from "@/app/components/Alert/alert";

//zod schema
const schema  = z.object({
    title : z.string().trim().min(3,"title must be at least 3 charecters").regex(/^[a-zA-Z0-9][a-zA-Z0-9\s.,!?():'"-]*$/,"Title Must start with letter"),
    category : z.string().regex(/^[a-zA-Z]+$/),
    state : z.enum(["published","draft"],{error:"article state required"}),
    description: z.string().trim().min(10,"must be at least 10 charecters").regex(/^[a-zA-Z0-9\s.,!?;:'"()\-_/&@#$%+]+$/,"only letter and numbers"),
    image :z.custom((files)=> files instanceof FileList).refine((files) => files.length > 0, {message: "Image is required"}).transform((files) => files[0]).refine((file) => file.size < 5 * 1024 * 1024, {message: "Image size must be less than 5MB"}),
});
const tiptapSchema = z.object({
    content : z.string().min(20,"Content must be at least 20 charecters")
});

const AddArticle = () => {
    const queryClient = useQueryClient();
    const {register , handleSubmit, watch, setValue, reset,formState:{errors}} = useForm({resolver:zodResolver(schema),defaultValues:{state : "published"}});
    const [articleContent , setArticleContent] = useState(null);
    const [resetForm , setResetForm] = useState(false);
    const {mutate,isSuccess,isError,data} = CreatArticle();

    const onSubmit = ({title,category,state,description,image})=>{
        const article = {
            title : title,
            category : category,
            state : state,
            description : description,
            image : image,
            content : articleContent,
        };
        // need to use safeParse cuz we have to get tiptap data and validated separately
        const contentCheck = tiptapSchema.safeParse({
            content : articleContent?.replace(/<[^>]*>/g,"").trim(),
        });
        if(!contentCheck.success)
        {
            return;
        }
        mutate(article,{
            onSuccess : async ()=>{
                await queryClient.invalidateQueries({
                    queryKey : ["Dashboard"]
                });
                await queryClient.invalidateQueries({
                    queryKey:["Articles"]
                });
                reset();
                setResetForm(!resetForm);
            }
        });
        
    };

    return (
        <div className="UserRouteParent">
            <div className="w-full flex flex-col justify-center">
                {isSuccess ? <SuccessAlert message={data}/> : (isError ? <Alert ErrorMessage={"Somthing went wrong"}/> : null)}
                <div className="w-full p-[10px] gap-[10px] flex justify-start">
                    <div className="flex items-start">
                        <div className="p-[10px] bg-gray-300 rounded-sm">
                            <PencilLine width={30} height={30} className="text-blue-600" />
                        </div>
                    </div>
                    <div className="flex flex-col justify-center">
                        <h1 className="text-[20px] font-medium">Create Article</h1>
                        <p className="text-gray-400">Share your thoughts with the community</p>
                    </div>
                </div>
                <hr className="border-gray-400"/>
                <form onSubmit={handleSubmit(onSubmit)} className="AddArticleForm">
                    <div className="w-full p-[10px] flex flex-col gap-[5px]">
                        <span className="flex gap-[5px] items-center">Title <p className="text-[12px] text-red-400 ">{errors.title?.message}</p></span>
                        <input {...register("title")} className="FormInputsStyle" type="text" placeholder="Enter article title..." required/>
                    </div>
                    <div className="w-full p-[10px] gap-[10px] flex flex-col md:flex-row">
                        {/* category */}
                        <div className="flex-1">
                            <div className="w-full flex flex-col gap-[5px]">
                                <span className="">Category</span>
                                <div className="w-full flex gap-[5px]">
                                    <select {...register("category")} name="category" className="FormInputsStyle font-medium" required>
                                        <option value={""} disabled>
                                            Chose a category
                                        </option>
                                        <option value={"JavaScript"}>
                                            JavaScript
                                        </option>
                                        <option value={"Reactjs"}>
                                            ReactJs
                                        </option>
                                        <option value={"Nextjs"}>
                                            NextJs
                                        </option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        {/* state */}
                        <div className="flex-1">
                            <div className="w-full flex flex-col gap-[5px]">
                                <span className="">State</span>
                                <div className="AddArticleState">
                                    <div className="flex-1">
                                        <button type="button" onClick={()=>{setValue("state","published")}} className={`${watch("state") === "published" ? "bg-blue-500 text-white":""}`}><Globe width={25} height={25}/>Published</button>
                                    </div>
                                    <div className="flex-1">
                                        <button type="button" onClick={()=>{setValue("state","draft")}} className={`${watch("state") === "draft" ? "bg-blue-500 text-white" : ""}`}><FileText width={25} height={25}/>Draft</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* description */}
                    <div className="w-full flex flex-col gap-[5px] p-[10px]">
                        <div className="w-full flex items-center gap-[10px]">
                            <span>Discription</span>
                            <p className="text-[12px] text-red-400">{errors.description?.message}</p>
                        </div>
                        <textarea {...register("description")} rows={4} className="FormInputsStyle"/>
                    </div>
                    {/* image */}
                    <div className="w-full flex flex-col gap-[5px] p-[10px]">
                        <span className="flex gap-[5px] items-center">Image<p className="text-[12px] text-red-400 ">{errors.image?.message}</p></span>
                        <label className="w-full lg:h-[300px] p-[10px] flex flex-col items-center justify-center cursor-pointer rounded-md border-gray-400 border-dashed border-[1px]">
                            <ImagePlus width={30} height={30} className="text-gray-500"/>
                            <p className="font-medium">Upload an image here</p>
                            <p className="text-gray-600">click to browse</p>
                            <p className="text-gray-600">Max: 5Mb</p>
                            <input {...register("image")} type="file" className="hidden" accept="image/*"/>
                        </label>
                    </div>
                    {/* text editor (tiptap) */}
                    <div className="w-full p-[10px] flex flex-col gap-[10px]">
                        <div className="w-full">
                            <span className="flex gap-[5px] items-center">Content{articleContent?.replace(/<[^>]*>/g,"").trim().length >= 20 ? null : <p className="text-[12px] text-purple-400">must be at least 20 charecters</p>}</span>
                        </div>
                        <Tiptap onChange={setArticleContent} reset={resetForm}/>
                    </div>
                    <hr className="border-gray-400"/>
                    {/* buttons */}
                    <div className="w-full p-[10px] flex justify-between items-center [&_button]:border-[1px] [&_button]:border-gray-300 [&_button]:cursor-pointer">
                        <button type="reset" onClick={()=>{setResetForm(!resetForm);reset()}} className="p-[10px] rounded-md bg-gray-100">Cancel</button>
                        <button type="submit" className="FormSubmitBtn hover:bg-blue-900">Create Article</button>
                    </div>
                </form>
            </div>
        </div>
        
    );
}
 
export default AddArticle;