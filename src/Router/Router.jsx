import {
  createBrowserRouter,
} from "react-router-dom";
import Home from "../Pages/Home";
import About from "../Pages/About";
import Contact from "../Pages/Contact";
import Pricing from "../Pages/Pricing";
import FAQs from "../Pages/FAQs";
import Registration from "../Pages/Registration";
import Login from "../Pages/Login";
import TestHome from "../Components/Test/TestHome";
import TestPreview from "../Components/Test/TestPreview";
import PrivacyAndPolicy from "../Pages/PrivacyAndPolicy";
import ResultDetails from "../Pages/ResultDetails";
import Main from "../Layout/Main";
import DashboardHome from "../Pages/Dashboard/Pages/DashboardHome";
import AllUsersTable from "../Pages/Dashboard/Pages/AllUsersTable";
import Profile from "../Pages/Dashboard/Pages/Profile";
import BillingHistory from "../Pages/Dashboard/Pages/BillingHistory";
import WhyUs from "../Pages/WhyUs";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/whyUs",
        element: <WhyUs />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/faqs",
        element: <FAQs />,
      },
      {
        path: "/pricing",
        element: <Pricing />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/regi",
        element: <Registration />,
      },
      {
        path: "/test",
        element: <TestPreview />,
      },
      {
        path: "/test/:employeeId",
        element: <TestHome />,
      },
      {
        path: "/resultDetails",
        element: <ResultDetails />
      },
      {
        path: "/privacyPolicy",
        element: <PrivacyAndPolicy />
      },
    ],
  },
  {
    path: "/dashboard",
    element: <DashboardHome />,
    children: [
      {
        path: "/dashboard/users",
        element: <AllUsersTable />,
      },
      {
        path: "/dashboard/profile",
        element: <Profile />,
      },
      {
        path: "/dashboard/billing",
        element: <BillingHistory />,
      },
    ],
  },
]);

export default router