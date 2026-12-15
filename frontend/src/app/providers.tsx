"use client";

import { useEffect } from "react";
import { store } from "../store";
import { loginSuccess, setLoading } from "../store/slices/authSlice";
import { Provider } from "react-redux";
import {Toaster} from 'react-hot-toast'

export default function Providers({
    children,
}: {
    children: React.ReactNode;
}) {

    useEffect(() => {
        const token = localStorage.getItem("token");
        const user = localStorage.getItem("user");

        if (token && user) {
            try {
                store.dispatch(
                    loginSuccess({
                        token,
                        user: JSON.parse(user),
                    })
                );
            } catch (error) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                store.dispatch(setLoading(false));
            }
        } else {
            store.dispatch(setLoading(false));
        }
    }, []);

    return (
        <Provider store={store}>
            <Toaster position="top-right" />
            {children}
        </Provider>
    )

}