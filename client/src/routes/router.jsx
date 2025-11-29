import { createBrowserRouter } from 'react-router';
import RootLayout from '../layouts/RootLayout';
import ForgetPasswordPage from '../pages/ForgetPasswordPage';
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      // Auth
      {
        path: 'auth/register',
        element: <RegisterPage />,
      },
      {
        path: 'auth/login',
        element: <LoginPage />,
      },
      {
        path: 'auth/forget-password',
        element: <ForgetPasswordPage />,
      },
    ],
  },
]);

export default router;
