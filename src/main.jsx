import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { QueryClient,QueryClientProvider } from '@tanstack/react-query';

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

import App from './App.jsx'
import AppProvider from './AppProvider.jsx';

import Login from "./Pages/Login.jsx"
import Register from "./Pages/Register.jsx"
import Show from "./Pages/Show.jsx"
import Profile from "./Pages/Profile.jsx"
import Home from './Pages/Home.jsx';


const queryClient = new QueryClient();


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/Login", element: <Login /> },
      { path: "/Register", element: <Register /> },
      { path: "/Show", element: <Show /> },
      { path: "/Profile", element: <Profile /> },
      {path: "/Show/:id" , element: <Show/>}
    ],
  },
]);

   

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <QueryClientProvider client={queryClient}>
     <AppProvider>
     <RouterProvider router={router}/>
    </AppProvider>
  </QueryClientProvider>
  </StrictMode>,
)
