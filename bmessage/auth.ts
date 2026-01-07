import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

const baseUrl = process.env.API_BASE_URL;

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            credentials: {
                email: {},
                password: {},
            },
            authorize: async (credentials) => {
                console.log("AUTHORIZE CALLED");
                console.log("CREDENTIALS:", credentials);

                const res = await fetch(`${baseUrl}/auth/signin`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        email: credentials?.email,
                        password: credentials?.password,
                    }),
                    credentials: "include",
                });

                console.log("FETCH STATUS:", res.status);

                if (!res.ok) {
                    console.error("LOGIN FAILED:", await res.text());
                    return null;
                }

                const user = await res.json();

                console.log(user);

                return {
                    id: user._id,
                    _id: user._id,
                    username: user.username,
                    email: user.email,
                    avatarUrl: user.avatarUrl,
                    refreshToken: user.refreshToken,
                    accessToken: user.accessToken,
                    accessTokenExpires: Date.now() + user.expiresIn,
                };
            },
        }),
    ],
    callbacks: {
        // Lưu Access Token vào JWT
        async jwt({ token, user }: { token: any; user: any }) {
            if (user) {
                console.log("token callback", token);
                console.log("user callback", user);
                return {
                    ...token,
                    refreshToken: user.refreshToken,
                    accessToken: user.accessToken,
                    accessTokenExpires: user.accessTokenExpires,
                    _id: user._id,
                    username: user.username,
                    email: user.email,
                    avatarUrl: user.avatarUrl,
                };
            }

            if (!token.accessTokenExpires || token.error === "RefreshAccessTokenError") {
                return token;
            }

            if (Date.now() < token.accessTokenExpires) {
                return token;
            }

            // Nếu đã hết hạn, tự động refresh
            return refreshAccessToken(token);
        },
        // Truyền Access Token vào Session để dùng ở Frontend (useSession)
        async session({ session, token }: any) {
            session.accessToken = token.accessToken;
            session.refreshToken = token.refreshToken;
            session.user._id = token.user;
            session.user.username = token.username;
            session.user.email = token.email;
            session.user.avatarUrl = token.avatarUrl;
            return session;
        },
    },
    pages: {
        signIn: "/", // Đường dẫn đến trang chứa LoginForm của bạn
    },
});

async function refreshAccessToken(token: any) {
    try {
        const response = await fetch(`${process.env.API_BASE_URL}/auth/refresh`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ refreshToken: token.refreshToken }),
        });

        const refreshedTokens = await response.json();

        if (!response.ok) throw refreshedTokens;

        return {
            ...token,
            accessToken: refreshedTokens.accessToken,
            accessTokenExpires: Date.now() + 10 * 60 * 1000,
            refreshToken: refreshedTokens.refreshToken ?? token.refreshToken,
        };
    } catch (error) {
        console.error("Lỗi RefreshAccessToken:", error);
        return {
            ...token,
            error: "RefreshAccessTokenError",
        };
    }
}
