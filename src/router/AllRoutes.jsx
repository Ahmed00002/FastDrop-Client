import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import MainLayout from "../layouts/MainLayout";
import HomePage from "../components/pages/HomePage";
import AuthLayout from "../layouts/AuthLayout";

const AllRoutes = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
          </Route>
          <Route path="auth" element={<AuthLayout />}>
            <Route
              index
              element={
                <>
                  <Navigate to={"login"} replace />
                </>
              }
            />
            <Route index path="login" element={"Login"} />
            <Route path="register" element={"Register page"} />
          </Route>

          <Route path="*" element={"Not Found"} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default AllRoutes;
