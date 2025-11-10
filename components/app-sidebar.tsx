'use client'

import { IceCreamConeIcon, Icon, Moon, Sun, Upload } from "lucide-react";
import { Button } from "./ui/button";
import { useTheme } from "next-themes";
import { useState } from "react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "./ui/sidebar";
import Link from "next/link";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useRouter } from "next/navigation";

type Chapter = string
type Index = number

export default function AppSidebar(){
    const {setTheme} = useTheme()
    const [isDark, setIsDark] = useState<Boolean>(false)
    const router = useRouter()
    const queryClient = useQueryClient()
    const {data, isPending, error} = useQuery({
        queryKey: ['chapter'],
        queryFn: async()=>{
            const res = await axios.get('http://127.0.0.1:8000/')
            return res.data.chapters as Chapter[]
        }
    })

    const mutation = useMutation({
        mutationFn: async(index: Index)=>{
            const res = await axios.post('http://127.0.0.1:8000/tweet', {index})
            return res.data
        },
        onSuccess: ()=>{
            queryClient.invalidateQueries({queryKey: ['tweet']})
        }
    })
    if (isPending) return <div>...Loading chapters</div>
    if (error) return

    console.log(data)
    return(
        <Sidebar>
            <SidebarGroup>
                <SidebarGroupContent>
                    <SidebarMenu>
                        <SidebarMenuItem className="flex justify-between">
                            <Button variant={'link'}><Link href={'/'}>Text tok</Link></Button>
                            <Button onClick={() => {
                                setIsDark(!isDark)
                                setTheme((t)=>(t == 'light'?'dark': 'light'))
                            }} variant={'ghost'}>
                                {isDark ? <Moon /> : <Sun />}
                            </Button>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarGroupContent>
            </SidebarGroup>

            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Chapters</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                
                                    {data.map((item, id)=>(<SidebarMenuButton onClick={()=>mutation.mutate(id=id)} key={id}><Link href={`/tweet/${id}`}>{item}</Link></SidebarMenuButton>))}
                                
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                            <Button onClick={()=>router.push('/')}><Upload /> Upload</Button>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    )
}

