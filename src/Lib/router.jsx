import { createBrowserRouter } from "react-router-dom";
import Home from "../home/Home";
import Post from "../Posts/Post";
import Details from "../Post Details/PostDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home/>
  },
  {
    path: "/posts",
    element: <Post/>
  },
  {
  path:"/posts/:id",
  element: <Details/>
}

])

export default router;