export interface User {
    _id: string;
    username: string;
    avatarUrl: string;
    joinedAt?: string;
    status?: "online" | "offline"; // Added for UI compatibility
}

export interface Message {
    _id: string;
    senderId: string | User;
    content: string;
    createdAt: string;
}

export interface Conversation {
    _id: string;
    type: "direct" | "group";
    participants: User[];
    lastMessage: Message | null;
    lastMessageAt: string;
    unreadCounts: Record<string, number>;
    createdAt: string;
    updatedAt: string;
}

export interface ChatState {
    conversations: Conversation[];
    messages: Record<string, Message[]>;
    activeConversationId: string | null;
    loading: boolean;
    currentUser: {
        _id: string;
        username: string;
        email: string;
        avatarUrl: string;
    };
}
