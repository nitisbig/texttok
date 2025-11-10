'use client'
import { DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";
import { DropdownMenu, DropdownMenuContent } from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { File, Link2, Upload, YoutubeIcon } from "lucide-react";
import { Popover, PopoverContent } from "./ui/popover";
import { PopoverTrigger } from "@radix-ui/react-popover";
import { Input } from "./ui/input";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";

type Url = string


export default function UploadSourceWindow(){
    const [inputUrl, setInputUrl] = useState<string>('')
    const queryClient = useQueryClient()
    const router = useRouter()
    const mutation = useMutation({
        mutationFn: async(url: Url)=>{
            const res= await axios.post('http://127.0.0.1:8000/init', {url})
            return res.data
        },
        onSuccess: ()=>{
            queryClient.invalidateQueries({queryKey: ['chapter']})
            queryClient.invalidateQueries({queryKey: ['tweet']})
            router.push('/tweet')
        }
    })
    return(
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button size={"lg"} variant={'outline'}><Upload /> Source</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top">
                <Popover>
                    <PopoverTrigger asChild><Button variant={'ghost'}><Upload /> Upload File</Button></PopoverTrigger>
                    <PopoverContent>
                        I am working hard for this feature. for now use link or Youtube
                    </PopoverContent>
                </Popover>

                <Popover>
                    <PopoverTrigger asChild><Button variant={'ghost'}><Link2 /> Enter link</Button></PopoverTrigger>
                    <PopoverContent>
                        <div className=" flex flex-col">
                            <div>Enter Web Link here</div>
                            <Input value={inputUrl} onChange={(e)=>setInputUrl(e.target.value)} />
                            <Button onClick={()=>mutation.mutate(inputUrl)} className="mt-1" variant={'outline'}>Submit</Button>
                        </div>
                    </PopoverContent>
                </Popover>
 
                <Popover>
                    <PopoverTrigger asChild><Button variant={'ghost'}> <YoutubeIcon /> Youtube</Button></PopoverTrigger>
                    <PopoverContent>
                        <div className=" flex flex-col">
                            <div>Enter Youtube Link here</div>
                            <Input />
                            <Button variant={'ghost'}>Submit</Button>
                        </div>
                    </PopoverContent>
                </Popover>

            </DropdownMenuContent>
        </DropdownMenu>
    )
}