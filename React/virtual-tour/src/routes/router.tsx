import { Suspense, type JSX, type ReactNode } from "react";

import { Navigate, Route, Routes } from "react-router-dom";
import { ROUTES } from "./routes";

interface IRoutesProps {
  children: ReactNode;
}

function PrivateRoute({ children }: { children: ReactNode }) {
  const token = "test";

  return token ? (
    <div className='containr'>{children as JSX.Element}</div>
  ) : (
    <Navigate to='/' replace />
  );
}

function PublicRoute(props: IRoutesProps) {
  const { children } = props;
  return <div className='containr'>{children as JSX.Element}</div>;
}

function AppRoutes() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      {/* <Navbar /> */}
      <Routes>
        {ROUTES.map((route) =>
          route.isPrivate ? (
            <Route
              key={route.name}
              path={route.path}
              element={
                <PrivateRoute>
                  <route.component />
                </PrivateRoute>
              }
            />
          ) : (
            <Route
              key={route.name}
              path={route.path}
              element={
                route.exact ? (
                  <PublicRoute>
                    <route.component />
                  </PublicRoute>
                ) : (
                  <route.component />
                )
              }
            />
          )
        )}
        <Route
          path='*'
          element={
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "80vh",
              }}
            >
              <h1>404 Page Not Found</h1>
            </div>
          }
        />
      </Routes>
      {/* <Footer /> */}
    </Suspense>
  );
}

export default AppRoutes;
