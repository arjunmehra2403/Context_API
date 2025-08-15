import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./Components/Login";
import Profile from "./Components/Profile";
import UserContextProvider from "./context/userContextProvider"

const AppRoutes = createBrowserRouter([{
  path: "/",
  element: <Login />,
},
{
  path: "/profile",
  element: (
    <Profile />
  )
}])

const App = () => {
  return (
    <UserContextProvider>
      <RouterProvider router={AppRoutes} />
    </UserContextProvider>
  )
}
export default App;