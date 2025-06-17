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
import axios from '../ApiHook/axiosInstance';
import FoodDetails from "../pages/Deatils/FoodDetails";
import Loading from "../pages/shared/Loading";
import PrivateRouter from "../provider/PrivateRouter";
import About from "../pages/about/About";
import ErrorPage from "../pages/shared/ErrorPage";

const router = createBrowserRouter([
    {
        path: "/",
    element:<RootLayOut></RootLayOut>,
    errorElement:<ErrorPage></ErrorPage>,
    children:
    [
      { path:'/',
        loader:()=>fetch('https://safe-bite-server.vercel.app/foods/nearexpiring'),
        hydrateFallbackElement:<Loading></Loading>,
      element:<Home></Home>
    },
    {
      path:'/fridge',
      Component: Fridge, 
    },
    {
      path:'/myitams',
      element:<PrivateRouter>
        <MyItams></MyItams>
      </PrivateRouter>
    },
    {
      path:'/addfood',
      element:<PrivateRouter>
        <AddFood></AddFood>
      </PrivateRouter>
    },
    {
      path:'/food/:id',
      loader:({params})=>axios(`/food/${params.id}`),
      element:<PrivateRouter>
        <FoodDetails></FoodDetails>
      </PrivateRouter>
    },
    {
      path:'/login',
      Component: Login,
    },
    {
      path:'/about',
      element:<About></About>
    },
    {
      path:'/register',
     Component:Register
    },
    ]
    },
])
export default router;