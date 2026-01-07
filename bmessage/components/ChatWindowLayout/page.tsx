"use client";

import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/lib/store";
import { addMessage } from "@/lib/features/chat/chatSlice";
import { Send, Paperclip, Smile, MoreVertical, Phone, Video, Info, MessageSquare } from "lucide-react";

export default function ChatWindowLayout() {
    const { activeConversationId, conversations, messages, currentUser } = useSelector((state: RootState) => state.chat);
    const dispatch = useDispatch();
    const [inputValue, setInputValue] = useState("");
    const scrollRef = useRef<HTMLDivElement>(null);

    const activeConv = conversations.find((c: any) => c._id === activeConversationId);
    const currentMessages = activeConversationId ? messages[activeConversationId] : [];
    const partner = activeConv?.participants.find((p: any) => p._id !== currentUser._id) || activeConv?.participants[0];

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [currentMessages]);

    const handleSendMessage = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!inputValue.trim() || !activeConversationId) return;

        const newMessage = {
            _id: Math.random().toString(36).substr(2, 9),
            senderId: currentUser._id,
            content: inputValue,
            createdAt: new Date().toISOString(),
        };

        dispatch(addMessage({ conversationId: activeConversationId, message: newMessage }));
        setInputValue("");
    };

    if (!activeConv || !partner) {
        return (
            <div className="glass flex flex-1 flex-col items-center justify-center rounded-4xl border shadow-2xl">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-violet-100 text-violet-500">
                    <MessageSquare size={40} />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Your messages</h3>
                <p className="mt-2 max-w-xs text-center text-slate-500">
                    Select a conversation from the sidebar to start chatting or start a new conversation.
                </p>
            </div>
        );
    }

    return (
        <div className="flex flex-1 flex-col overflow-hidden rounded-4xl border border-white/50 bg-white/60 shadow-2xl backdrop-blur-2xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 bg-white/30 px-6 py-4">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <img src={partner.avatarUrl} className="h-12 w-12 rounded-2xl object-cover shadow-md" alt={partner.username} />
                        {partner.status === "online" && (
                            <div className="status-online absolute -right-1 -bottom-1 h-3.5 w-3.5 rounded-full border-2 border-white" />
                        )}
                    </div>
                    <div>
                        <h3 className="leading-tight font-bold text-slate-800">{partner.username}</h3>
                        <p className="text-xs font-medium text-emerald-500">{partner.status === "online" ? "Active now" : "Away"}</p>
                    </div>
                </div>

                <div className="flex items-center gap-1">
                    <HeaderButton icon={<Phone size={20} />} />
                    <HeaderButton icon={<Video size={20} />} />
                    <div className="w-1px mx-2 h-6 bg-slate-100" />
                    <HeaderButton icon={<Info size={20} />} />
                    <HeaderButton icon={<MoreVertical size={20} />} />
                </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-6 overflow-y-auto scroll-smooth p-6">
                {currentMessages?.map((msg: any) => {
                    const isMe = msg.senderId === currentUser._id;
                    const timestamp = new Date(msg.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

                    return (
                        <div key={msg._id} className={`flex ${isMe ? "justify-end" : "justify-start"} message-bounce`}>
                            <div className={`flex max-w-[75%] gap-3 ${isMe ? "flex-row-reverse" : "flex-row"}`}>
                                {!isMe && <img src={partner.avatarUrl} className="mt-auto h-8 w-8 rounded-lg shadow-sm" alt={partner.username} />}
                                <div className="flex flex-col">
                                    <div
                                        className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                                            isMe ? "chat-bubble-sent rounded-tr-none" : "chat-bubble-received rounded-tl-none"
                                        }`}
                                    >
                                        {msg.content}
                                    </div>
                                    <span className={`mt-1 text-[10px] font-medium text-slate-400 ${isMe ? "text-right" : "text-left"}`}>{timestamp}</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Input Area */}
            <div className="bg-white/30 p-6 backdrop-blur-md">
                <form
                    onSubmit={handleSendMessage}
                    className="flex items-center gap-2 rounded-3xl border border-violet-50 bg-white p-2 pr-2 pl-4 shadow-xl shadow-violet-100"
                >
                    <button type="button" className="p-2 text-slate-400 transition-colors hover:text-violet-600">
                        <Paperclip size={20} />
                    </button>
                    <input
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Type something magical..."
                        className="flex-1 border-none bg-transparent py-2 text-sm placeholder:text-slate-400 focus:ring-0"
                    />
                    <button type="button" className="p-2 text-slate-400 transition-colors hover:text-violet-600">
                        <Smile size={20} />
                    </button>
                    <button
                        type="submit"
                        disabled={!inputValue.trim()}
                        className="rounded-2xl bg-violet-600 p-3 text-white shadow-lg shadow-violet-200 transition-all hover:bg-violet-700 disabled:opacity-50 disabled:grayscale"
                    >
                        <Send size={20} />
                    </button>
                </form>
            </div>
        </div>
    );
}

const HeaderButton = ({ icon }: { icon: React.ReactNode }) => (
    <button className="rounded-xl p-2.5 text-slate-400 transition-all hover:bg-violet-50 hover:text-violet-600">{icon}</button>
);
