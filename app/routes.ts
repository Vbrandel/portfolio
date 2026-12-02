import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("projets", "pages/projets.tsx"),
  route("*", "pages/not-found.tsx"),
] satisfies RouteConfig;