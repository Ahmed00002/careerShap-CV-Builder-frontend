import React from "react";
import { Route, Routes } from "react-router";
import App from "../layouts/App";
import HomePage from "../pages/HomePage";

const Router = () => {
  return (
    <>
      <Routes>
        {/* main layout pages */}
        <Route path="/" element={<App />}>
          <Route index element={<HomePage />} />
        </Route>
      </Routes>
    </>
  );
};

export default Router;
