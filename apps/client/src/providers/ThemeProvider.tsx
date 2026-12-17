"use client"

import { useEffect, type ReactNode } from "react"
import { useAppDispatch, useAppSelector } from "./hooks"
import { THEME_STORAGE_KEY } from "@/shared/constants/theme";
import { setTheme, ThemeMode } from "./slices/themeSlice";

interface ThemeProviderProps {
    children: ReactNode
}


export function ThemeProviderToHtml({children}: ThemeProviderProps) {
    
    const mode = useAppSelector((state) => state.theme.mode);
    const isLoaded = useAppSelector((state) => state.theme.isLoaded);

    const dispatch = useAppDispatch();

    useEffect(() => {
        let initialTheme: ThemeMode = "light";
        try{
            const saved = localStorage.getItem(THEME_STORAGE_KEY);
            if(saved === 'dark') {
                initialTheme = 'dark';
            }
        }
        catch{

        }
        dispatch(setTheme(initialTheme));
    }, [dispatch]);


    useEffect(() => {
        if(!isLoaded) {
            return;
        }
        document.documentElement.classList.toggle("dark", mode === "dark");
    }, [mode, isLoaded]);

    return <>{children}</>
}