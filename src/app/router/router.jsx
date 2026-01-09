import { createBrowserRouter } from "react-router";
import { Home } from "../../pages/Home/Home";
import { About } from "../../pages/About/About";
import { Root } from "../Root";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "about",
        Component: About,
      },
    ],
  },
]);

export { router };
