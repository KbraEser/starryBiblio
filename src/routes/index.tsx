import { lazy } from "react";
import type { RouteConfig } from "./types";
import BookDetailPage from "../pages/books/BookDetailPage";

// Lazy loading ile sayfaları yükle
const HomePage = lazy(() => import("../pages/HomePage"));
const AboutPage = lazy(() => import("../pages/AboutPage"));
const LoginPage = lazy(() => import("../pages/auth/LoginPage"));
const RegisterPage = lazy(() => import("../pages/auth/RegisterPage"));
const GoogleCallbackPage = lazy(
  () => import("../pages/auth/GoogleCallbackPage")
);
const DashboardPage = lazy(() => import("../pages/dashboard/DashboardPage"));
const ProfilePage = lazy(() => import("../pages/dashboard/ProfilePage"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage"));
const SearchPage = lazy(() => import("../pages/books/SearchPage"));

// Route yapılandırması
export const routes: RouteConfig[] = [
  {
    path: "/",
    element: HomePage,
    layout: "main",
    title: "Ana Sayfa",
  },
  {
    path: "/about",
    element: AboutPage,
    layout: "main",
    title: "Hakkında",
  },
  {
    path: "/auth",
    children: [
      {
        path: "login",
        element: LoginPage,
        layout: "auth",
        title: "Giriş Yap",
      },
      {
        path: "register",
        element: RegisterPage,
        layout: "auth",
        title: "Kayıt Ol",
      },
      {
        path: "callback",
        element: GoogleCallbackPage,
        layout: "none",
        title: "Giriş Yapılıyor",
      },
    ],
  },
  {
    path: "/dashboard",
    element: DashboardPage,
    layout: "main",
    protected: true,
    title: "Dashboard",
  },
  {
    path: "/profile",
    element: ProfilePage,
    layout: "main",
    protected: true,
    title: "Profil",
  },
  {
    path: "*",
    element: NotFoundPage,
    layout: "none",
    title: "Sayfa Bulunamadı",
  },
  {
    path: "/search",
    element: SearchPage,
    layout: "main",
    title: "Arama",
  },
  {
    path: "/books/:id",
    element: BookDetailPage,
    layout: "main",
    title: "Kitap Detayı",
  },
];
