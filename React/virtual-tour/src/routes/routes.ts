import { lazy } from "react";

export const ROUTES = [
  {
    path: "/",
    exact: true,
    component: lazy(() => import("../pages/home")),
    name: "main",
    isPrivate: false,
  },
  {
    path: "/tour",
    exact: true,
    component: lazy(() => import("../pages/tour")),
    name: "main",
    isPrivate: false,
  },
];
