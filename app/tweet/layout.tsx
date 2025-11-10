import AppSidebar from "@/components/app-sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import React from "react";



const Layout = ({children}: {children: React.ReactNode})=>{
    return(
        <div>
        <SidebarProvider>
            <AppSidebar />
            <SidebarTrigger />
        {children}
        </SidebarProvider>
    </div> 
    )
}

export default Layout