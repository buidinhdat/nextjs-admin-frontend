import {Outfit} from 'next/font/google';
import './globals.css';
import "flatpickr/dist/flatpickr.css";
import {SidebarProvider} from '@/context/SidebarContext';
import {ThemeProvider} from '@/context/ThemeContext';
import "react-toastify/dist/ReactToastify.css";
import {ToastContainer} from "react-toastify";
import ToastListener from "@/components/toast/ToastListener";
import {PrimeReactProvider, PrimeReactContext} from 'primereact/api';
import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import Tailwind from 'primereact/passthrough/tailwind';
import './primereact-overrides.css'
const outfit = Outfit({
    subsets: ["latin"],
});

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <PrimeReactProvider value={{ unstyled: true, pt: Tailwind  }}>
            <html lang="en">
            <body className={`${outfit.className} dark:bg-gray-900`}>
            <ThemeProvider>
                <SidebarProvider>{children}</SidebarProvider>
                <ToastContainer
                    position="top-right"
                    autoClose={3000}
                    hideProgressBar={false}
                    newestOnTop
                    closeOnClick
                    pauseOnHover
                    draggable
                    theme="colored"
                />

                <ToastListener/>
            </ThemeProvider>
            </body>
            </html>
        </PrimeReactProvider>
    );
}
