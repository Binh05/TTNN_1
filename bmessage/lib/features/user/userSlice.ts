import { UserState } from "@/types/userType";
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

const initialState = {
    _id: null,
    accessToken: null,
    username: null,
    email: null,
    avatarUrl: null,
} satisfies UserState as UserState;

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUser: (state, action: PayloadAction<UserState>) => {
            return action.payload;
        },
        clearUser: () => initialState,
    },
});

export const UserReducer = userSlice.reducer;
export const { setUser, clearUser } = userSlice.actions;
