import { configureStore } from "@reduxjs/toolkit";
import { ChatReducer } from "./features/chat/chatSlice";

export const makeStore = () => {
    return configureStore({
        reducer: {
            chat: ChatReducer,
        },
    });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
