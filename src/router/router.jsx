import {
  createBrowserRouter
} from "react-router";
import AddFood from "../pages/AddFood";
import RootLayOut from "../layout/RootLayOut";
import Home from "../pages/Home/Home";
import Register from "../pages/Registe/Registe";
import Login from "../pages/Login/Login";
import Fridge from "../pages/Fridge/Fridge";
import MyItams from "../pages/MyItams/MyItams";

const router = createBrowserRouter([
    {
        path: "/",
    element:<RootLayOut></RootLayOut>,
    children:
    [
      { path:'',
      element:<Home></Home>
    },
    {
      path:'/fridge',
      Component: Fridge, 
    },
    {
      path:'/myitams',
      element:<MyItams></MyItams>
    },
    {
      path:'/addfood',
      element:<AddFood></AddFood>
    },
    {
      path:'/login',
      Component: Login,
    },
    {
      path:'/register',
     Component:Register
    },
    ]
    },
])
export default router;