import { createBrowserRouter } from "react-router-dom";
import Register from "../pages/Register";
import Login from "../pages/Login";
import VerifyOtp from "../pages/VerifyOtp";

const router=createBrowserRouter([
   {path:"/",element:<Register/>},
   {path:"/verify-otp",element:<VerifyOtp />},
   {path:"/login",element:<Login/>}
   
])

export default router