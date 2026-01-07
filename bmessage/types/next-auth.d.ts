// types/next-auth.d.ts
import NextAuth, { DefaultSession } from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
    interface Session {
        accessToken: string;
        refreshToken: string;
        error?: "RefreshAccessTokenError"; // Dùng để thông báo cho frontend khi refresh thất bại
        user: {
            _id: string;
            username: string;
            email: string;
            avatarUrl: string;
        } & DefaultSession["user"];
    }

    // interface User {
    //     _id: string;
    //     username: string;
    //     email: string;
    //     avatarUrl?: string | null;
    //     accessToken: string;
    //     refreshToken: string;
    //     expiresIn: number;
    // }
}

declare module "next-auth/jwt" {
    interface JWT {
        accessToken: string;
        refreshToken: string;
        accessTokenExpires: number;
        _id: string;
        username: string;
        avatarUrl: string;
        error?: "RefreshAccessTokenError";
    }
}
