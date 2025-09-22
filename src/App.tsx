import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./components/Layouts/MainLayout";
import { Home } from "./components/UI/Home";
import FetchOld from "./components/UI/FetchOld";
import FetchRQ from "./components/UI/FetchRQ";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import SingleElement from "./components/UI/SingleElement";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/fetchold",
        element: <FetchOld />,
      },
      {
        path: "/fetchrq",
        element: <FetchRQ />,
      },
      {
        path:"/rq/:id",
        element:<SingleElement/>
      }
    ],
  },
]);

const queryClient = new QueryClient()

const App = () => {
  return (
    <><div><Toaster/></div>

      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools initialIsOpen={false} />
        <RouterProvider router={router} />
      </QueryClientProvider>
    </>
  );
};

export default App;
