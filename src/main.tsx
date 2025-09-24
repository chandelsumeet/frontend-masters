import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css'
import Home from './features/home/Home.tsx';
import Contact from './features/contact/Contact.tsx';
import Navbar from './layout/AppLayout.tsx';
import AppLayout from './layout/AppLayout.tsx';
import Admin from './features/admin/Admin.tsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [{
      path: "/",
      element: <Home />
    },
    {
      path: "/contact",
      element: <Contact />
    },
    {
      path: "/admin",
      element: <Admin />
    }
    ]
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
