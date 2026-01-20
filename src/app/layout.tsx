import { StrictMode } from "react";
import "../index.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import AuthProvider from "../Context/AuthProvider";
import { Toaster } from 'react-hot-toast';

export const metadata = {
    title: "PawMart",
    description: "PawMart Application",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" data-theme="light">
            <body>
                <StrictMode>
                    <AuthProvider>
                        {children}
                        <Toaster />
                    </AuthProvider>
                </StrictMode>
            </body>
        </html>
    );
}
