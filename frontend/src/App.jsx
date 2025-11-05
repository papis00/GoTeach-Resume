// import React from "react";
// import UserProvider from "./context/UserContext.jsx";
// import LandingPage from "./pages/LandingPage.jsx";

// function App() {
//   return (
//     <UserProvider>
//       <LandingPage />
//     </UserProvider>
//   );
// }

// export default App;

// import UserProvider from "./context/UserContext.jsx";

// function App() {
//   return (
//     <UserProvider>
//       <div style={{ backgroundColor: "blue", height: "100vh", color: "white" }}>
//         <h1>Test UserProvider fonctionne !</h1>
//       </div>
//     </UserProvider>
//   );
// }


import { Route, Routes } from "react-router-dom";
import LandingPage from "./pages/LandingPage.jsx";
import UserProvider from "./context/UserContext.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import EditResume from "./components/EditResume.jsx";
import { Toaster } from "react-hot-toast";

console.log("App.jsx charge")
function App() {
  console.log("App.jsx rendue")
  return (
    <UserProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/resume/:resumeId" element={<EditResume />} />
      </Routes>

      <Toaster toastOptions={{
        className: "",
        style: {
          fontSize: "13px"
        }
      }}></Toaster>

    </UserProvider>
  );
}



export default App;
