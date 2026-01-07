import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ChatState, Message, Conversation, User } from "@/types/store";

const MOCK_CURRENT_USER = {
    _id: "695b9d2454e8cbc551468588",
    username: "binh dep trai",
    email: "binh@example.com",
    avatarUrl: "https://res.cloudinary.com/dyt536gfk/image/upload/v1765993320/chatapp-mobile/avatar_e9pjjr.jpg",
};

const initialState: ChatState = {
    conversations: [
        {
            _id: "695e32179fc2788976c4e166",
            type: "direct",
            participants: [
                {
                    _id: "695b9d2454e8cbc551468588",
                    username: "binh dep trai",
                    avatarUrl: "https://res.cloudinary.com/dyt536gfk/image/upload/v1765996624/avatar_e9pjjr.jpg",
                    joinedAt: "2026-01-07T10:14:47.344Z",
                },
                {
                    _id: "695e30d49fc2788976c4e14c",
                    username: "user 3",
                    avatarUrl: "https://res.cloudinary.com/dyt536gfk/image/upload/v1765996624/avatar_e9pjjr.jpg",
                    joinedAt: "2026-01-07T10:14:47.344Z",
                },
            ],
            lastMessage: {
                _id: "695e32179fc2788976c4e168",
                content: "Binh gui tin nhan de test",
                senderId: "695b9d2454e8cbc551468588",
                createdAt: "2026-01-07T10:14:47.459Z",
            },
            lastMessageAt: "2026-01-07T10:14:47.459Z",
            unreadCounts: {
                "695b9d2454e8cbc551468588": 0,
                "695e30d49fc2788976c4e14c": 1,
            },
            createdAt: "2026-01-07T10:14:47.346Z",
            updatedAt: "2026-01-07T10:14:47.596Z",
        },
        {
            _id: "695e31d19fc2788976c4e160",
            type: "direct",
            participants: [
                {
                    _id: "695e30d49fc2788976c4e14c",
                    username: "user 10",
                    avatarUrl: "https://res.cloudinary.com/dyt536gfk/image/upload/v1765996624/avatar_e9pjjr.jpg",
                    joinedAt: "2026-01-07T10:13:37.809Z",
                },
                {
                    _id: "695b9d2454e8cbc551468588",
                    username: "binh dep trai",
                    avatarUrl: "https://res.cloudinary.com/dyt536gfk/image/upload/v1765996624/avatar_e9pjjr.jpg",
                    joinedAt: "2026-01-07T10:13:37.810Z",
                },
            ],
            lastMessage: null,
            lastMessageAt: "2026-01-07T10:13:37.755Z",
            unreadCounts: {},
            createdAt: "2026-01-07T10:13:37.817Z",
            updatedAt: "2026-01-07T10:13:37.817Z",
        },
    ],
    messages: {
        "695e32179fc2788976c4e166": [
            { _id: "m1", senderId: "695e30d49fc2788976c4e14c", content: "Hi Binh!", createdAt: "2026-01-07T10:00:00Z" },
            { _id: "m2", senderId: "695b9d2454e8cbc551468588", content: "Hey! How are you?", createdAt: "2026-01-07T10:05:00Z" },
            {
                _id: "695e32179fc2788976c4e168",
                senderId: "695b9d2454e8cbc551468588",
                content: "Binh gui tin nhan de test",
                createdAt: "2026-01-07T10:14:47.459Z",
            },
        ],
    },
    activeConversationId: "695e32179fc2788976c4e166",
    loading: false,
    currentUser: MOCK_CURRENT_USER,
};

const chatSlice = createSlice({
    name: "chat",
    initialState,
    reducers: {
        setActiveConversation: (state, action: PayloadAction<string>) => {
            state.activeConversationId = action.payload;
            const conv = state.conversations.find((c) => c._id === action.payload);
            if (conv) {
                conv.unreadCounts[state.currentUser._id] = 0;
            }
        },
        addMessage: (state, action: PayloadAction<{ conversationId: string; message: Message }>) => {
            const { conversationId, message } = action.payload;
            if (!state.messages[conversationId]) {
                state.messages[conversationId] = [];
            }
            state.messages[conversationId].push(message);

            const conv = state.conversations.find((c) => c._id === conversationId);
            if (conv) {
                conv.lastMessage = message;
                conv.lastMessageAt = message.createdAt;
            }
        },
        setConversations: (state, action: PayloadAction<Conversation[]>) => {
            state.conversations = action.payload;
        },
        reset: () => initialState,
    },
});

export const { setActiveConversation, addMessage, setConversations, reset } = chatSlice.actions;
export const ChatReducer = chatSlice.reducer;
