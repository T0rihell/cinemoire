
import type { Metadata } from "next";
import { Suspense } from "react";

import {
  AppRouterCacheProvider,
} from "@mui/material-nextjs/v16-appRouter";

import {
  ThemeProvider,
} from "@mui/material/styles";

import CssBaseline from "@mui/material/CssBaseline";

import StoreProvider from "./StoreProvider";
import theme from "@/theme";

import "./globals.css";

export const metadata: Metadata = {
  title: "Cinémoire",
  description:
    "Персональна фільмотека та кінопідбірки",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uk"
      data-scroll-behavior="smooth"
    >
      <body>
        <AppRouterCacheProvider
          options={{ enableCssLayer: true }}
        >
          <ThemeProvider theme={theme}>
            <CssBaseline />

            <Suspense
              fallback={
                <div className="loadingFallback">
                  Завантаження Cinémoire...
                </div>
              }
            >
              <StoreProvider>
                {children}
              </StoreProvider>
            </Suspense>
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
