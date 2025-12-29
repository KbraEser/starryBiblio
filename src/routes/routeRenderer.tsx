import { Routes, Route, useLocation } from "react-router-dom";
import { Suspense, useEffect } from "react";
import type { RouteConfig } from "./types";
import ProtectedRoute from "../components/ProtectedRoute";
import MainLayout from "../components/layouts/MainLayout";
import AuthLayout from "../components/layouts/AuthLayout";

interface RouteRendererProps {
  routes: RouteConfig[];
}

const RouteRenderer = ({ routes }: RouteRendererProps) => {
  const location = useLocation();

  // Sayfa başlığını güncelle
  useEffect(() => {
    const currentRoute = findRouteByPath(routes, location.pathname);
    if (currentRoute?.title) {
      document.title = `${currentRoute.title} - StarryBiblio`;
    }
  }, [location.pathname, routes]);

  // Route'ları render et
  const renderRoutes = (
    routeConfigs: RouteConfig[],
    parentPath = ""
  ): (React.ReactElement | null)[] => {
    return routeConfigs.map((route, index) => {
      // Root path için özel kontrol
      const isRootPath = route.path === "/";
      const fullPath = isRootPath
        ? "/"
        : parentPath
        ? `${parentPath}/${route.path}`.replace("//", "/")
        : route.path;

      // Nested children varsa
      if (route.children && route.children.length > 0) {
        return (
          <Route key={`${fullPath}-${index}`} path={route.path}>
            {renderRoutes(route.children, fullPath)}
          </Route>
        );
      }

      // Element yoksa (sadece parent route)
      if (!route.element) {
        return null;
      }

      // Element component'ini al
      const Element = route.element;

      let WrappedElement = (
        <Suspense
          fallback={
            <div style={{ padding: "20px", textAlign: "center" }}>
              Yükleniyor...
            </div>
          }
        >
          <Element />
        </Suspense>
      );

      // Protected route kontrolü
      if (route.protected) {
        WrappedElement = (
          <ProtectedRoute roles={route.roles}>{WrappedElement}</ProtectedRoute>
        );
      }

      // Layout wrapper'ı
      if (route.layout === "main") {
        WrappedElement = <MainLayout>{WrappedElement}</MainLayout>;
      } else if (route.layout === "auth") {
        WrappedElement = <AuthLayout>{WrappedElement}</AuthLayout>;
      }
      // "none" layout için wrapper ekleme
      return (
        <Route
          key={`${fullPath}-${index}`}
          path={isRootPath ? "/" : route.path}
          index={route.index}
          element={WrappedElement}
        />
      );
    });
  };

  return <Routes>{renderRoutes(routes)}</Routes>;
};

// Path'e göre route bul
const findRouteByPath = (
  routes: RouteConfig[],
  pathname: string,
  parentPath = ""
): RouteConfig | null => {
  for (const route of routes) {
    // Root path için özel kontrol
    const isRootPath = route.path === "/";
    const fullPath = isRootPath
      ? "/"
      : parentPath
      ? `${parentPath}/${route.path}`.replace("//", "/")
      : route.path;

    // Exact match
    if (fullPath === pathname || (route.path === "*" && pathname !== "/")) {
      return route;
    }

    // Nested children kontrolü
    if (route.children) {
      const found = findRouteByPath(route.children, pathname, fullPath);
      if (found) return found;
    }
  }
  return null;
};

export default RouteRenderer;
