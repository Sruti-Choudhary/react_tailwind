import "./index.css";

import { createBrowserRouter, RouterProvider } from "react-router";
import Details from "./Details";
import { Homee } from "./Homee";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Homee,
  },
  {
    path: "users/:username",
    Component: Details,
  },
]);

export default function git() {
  return <RouterProvider router={router} />;
}
