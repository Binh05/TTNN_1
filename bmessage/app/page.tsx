import { AppSidebar } from "@/components/sideBar/app-sidebar";
import ChatWindowLayout from "../components/ChatWindowLayout/page";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function Page() {
    return (
        <SidebarProvider>
            <AppSidebar />

            <div className="flex h-screen w-full p-2">
                <ChatWindowLayout />
            </div>
        </SidebarProvider>
    );
}
