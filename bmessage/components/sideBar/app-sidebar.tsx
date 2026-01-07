"use client";

import { MessageSquare, Search, UserPlus, Plus } from "lucide-react";
import { NavUser } from "@/components/sideBar/nav-user";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarRail } from "@/components/ui/sidebar";
import { useSession } from "next-auth/react";
import { Skeleton } from "../ui/skeleton";
import { Button } from "../ui/button";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { RootState } from "@/lib/store";
import { setActiveConversation } from "@/lib/features/chat/chatSlice";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    const { data: session, status } = useSession();
    const { conversations, activeConversationId, currentUser } = useAppSelector((state: RootState) => state.chat);
    const dispatch = useAppDispatch();

    return (
        <Sidebar collapsible="icon" {...props}>
            <SidebarHeader>
                <div className="p-6 pb-2">
                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-linear-to-tr from-violet-600 to-pink-500 text-white shadow-lg">
                            <MessageSquare size={22} />
                        </div>
                        <h1 className="bg-linear-to-r from-violet-700 to-pink-600 bg-clip-text text-xl font-bold text-transparent">BMessage</h1>
                    </div>

                    <div className="relative mb-4">
                        <Search className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search messages..."
                            className="w-full rounded-xl border border-slate-200 bg-white/60 py-2 pr-4 pl-10 text-sm shadow-sm transition-all focus:ring-2 focus:ring-violet-400 focus:outline-none"
                        />
                    </div>

                    <Button className="bg-gradient-primary mb-6 w-full gap-2 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:opacity-80 active:scale-90">
                        <Plus size={18} />
                        <span>New Conversation</span>
                    </Button>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <div className="custom-scrollbar flex-1 overflow-y-auto px-4 pb-4">
                    <div className="mb-3 flex items-center justify-between px-2">
                        <p className="text-[11px] font-bold tracking-widest text-slate-400 uppercase">Recent Chats</p>
                        <button className="p-1 text-violet-500 transition-colors hover:text-violet-700">
                            <UserPlus size={14} />
                        </button>
                    </div>

                    <div className="space-y-1.5">
                        {conversations.map((conv) => {
                            // Find the partner in the direct chat
                            const partner = conv.participants.find((p) => p._id !== currentUser._id) || conv.participants[0];
                            const unreadCount = conv.unreadCounts[currentUser._id] || 0;
                            const lastMsgContent = conv.lastMessage?.content || "No messages yet";

                            return (
                                <button
                                    key={conv._id}
                                    onClick={() => dispatch(setActiveConversation(conv._id))}
                                    className={`flex w-full items-center gap-3 rounded-2xl p-3 transition-all duration-300 ${
                                        activeConversationId === conv._id
                                            ? "scale-[1.02] border border-violet-100 bg-white shadow-md"
                                            : "grayscale-[0.3] hover:bg-white/50 hover:grayscale-0"
                                    }`}
                                >
                                    <div className="relative shrink-0">
                                        <img
                                            src={partner.avatarUrl}
                                            className="h-11 w-11 rounded-xl border border-slate-100 object-cover shadow-sm"
                                            alt={partner.username}
                                        />
                                        {partner.status === "online" && (
                                            <div className="status-online absolute -right-0.5 -bottom-0.5 h-3.5 w-3.5 rounded-full border-2 border-white" />
                                        )}
                                    </div>
                                    <div className="flex-1 overflow-hidden text-left">
                                        <div className="mb-0.5 flex items-center justify-between">
                                            <span className="truncate text-sm font-bold text-slate-700">{partner.username}</span>
                                            {unreadCount > 0 && (
                                                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-600 px-1 text-[10px] font-bold text-white">
                                                    {unreadCount}
                                                </span>
                                            )}
                                        </div>
                                        <p className={`truncate text-xs ${unreadCount > 0 ? "font-semibold text-slate-900" : "text-slate-500"}`}>
                                            {lastMsgContent}
                                        </p>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </SidebarContent>
            <SidebarFooter>
                {status === "loading" ? (
                    <NavUserSkeleton />
                ) : (
                    <NavUser user={{ name: session?.user.username, email: session?.user.email, avatar: session?.user.avatarUrl }} />
                )}
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    );
}

function NavUserSkeleton() {
    return (
        <div className="flex items-center gap-2 px-4 py-2">
            {/* Giả lập Avatar tròn */}
            <Skeleton className="h-8 w-8 rounded-lg" />

            {/* Giả lập Tên và Email (chỉ hiển thị khi sidebar không bị thu nhỏ) */}
            <div className="flex flex-1 flex-col gap-1 overflow-hidden">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-32" />
            </div>
        </div>
    );
}
