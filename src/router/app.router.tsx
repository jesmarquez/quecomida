import { createHashRouter, Navigate } from 'react-router';
import { DashboardPage } from '../vendors/page/DashboardPage';
import { LoginPage } from '../auth/pages/loginPage';
import { AddMealPage } from '../vendors/page/AddMealPage';
import { MainLayout } from '../components/layouts/MainLayout';
import { MealsPage } from '../customers/pages/MealsPage';
import { OrdersPage } from '../vendors/page/OrdersPage';
import { PlaceOrderPage } from '../customers/pages/PlaceOrderPage';
import { OrderConfirmedPage } from '../customers/pages/OrderConfirmedPage';
import { RegisterVendorPage } from '../auth/pages/RegisterVendorPage';
import { ForgetPasswordPage } from '../auth/pages/ForgetPasswordPage';
import { ChangePasswordPage } from '../auth/pages/ChangePasswordPage';
import { SignupErrorPage } from '../auth/pages/SignupErrorPage';
import { OrderProgressPage } from '../vendors/page/OrderProgressPage';

export const appRouter = createHashRouter([
  {
    path: "/",
    element: <MainLayout/>,
    children: [
      {
        path: '/',
        element: <MealsPage/>
      },
      {
        path: "place-order/:id",
        element: <PlaceOrderPage/>
      },
      {
        path: "order-confirmed",
        element: <OrderConfirmedPage/>
      }

    ]
  },
  {
    path:'vendor',
    element: <MainLayout />,
    children: [
      {
        path: "dashboard",
        element: <DashboardPage />,
      },
      {
        path: "orders",
        element: <OrdersPage/>
      },
      {
        path: "meal/:id",
        element: <AddMealPage />
      },
      {
        path: "order-progress/:id",
        element: <OrderProgressPage />
      }
    ]
  },
  {
    path: "auth",
    children: [
      {
        index: true,
        element: <Navigate to="/auth/login"/>
      },
      {
        path: "login",
        element: <LoginPage/>
      },
      {
        path: 'register',
        element: <RegisterVendorPage/>
      },
      {
        path: 'forget-password',
        element: <ForgetPasswordPage/>
      },
      {
        path: 'change-password',
        element: <ChangePasswordPage/>
      }
    ]
  },
  {
    path: 'signup-error',
    element: <SignupErrorPage/>
  },
  {
    path:  '*',
    element: <Navigate to="/" />
  }
])