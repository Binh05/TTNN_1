import { signOut } from "next-auth/react";

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

export const signout = async (token: string) => {
    const res = await fetch(`${baseUrl}/auth/signout`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ refreshToken: token }),
    });

    await signOut({ redirect: false });

    return res;
};
