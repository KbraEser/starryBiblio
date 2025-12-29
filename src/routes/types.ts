import type { ComponentType, LazyExoticComponent } from "react";

export interface RouteConfig {
  path: string;
  element?: LazyExoticComponent<ComponentType<any>> | ComponentType<any>;
  children?: RouteConfig[];
  index?: boolean;
  protected?: boolean;
  roles?: string[];
  layout?: "main" | "auth" | "none";
  title?: string;
  meta?: {
    description?: string;
    keywords?: string;
  };
}
