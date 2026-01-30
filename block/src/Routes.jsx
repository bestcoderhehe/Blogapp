import React from "react";
import { Routes, Route } from "react-router-dom";

const Routes = () => {
  return (
    <div>
      <Routes>
        <Route path="/about" element={<Button />} />
      </Routes>
    </div>
  );
};

export default Routes;
