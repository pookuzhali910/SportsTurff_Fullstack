
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Login from "./pages/Player/Login";
import Register from "./pages/Player/Register";
import Dashboard from "./pages/Player/Dashboard";



import OwnerLogin from "./pages/Owner/OwnerLogin";
import OwnerRegister from "./pages/Owner/OwnerRegister";
import OwnerLayout from "./pages/Owner/OwnerLayout";
import OwnerDashboard from "./pages/Owner/OwnerDashboard";



function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/player/login" element={<Login />} />
                <Route path="/player/register" element={<Register />} />
                <Route path="/player/dashboard" element={<Dashboard />} />
                

                <Route path="/owner/login" element={<OwnerLogin />} />
                <Route path="/owner/register" element={<OwnerRegister />} />
                <Route path="/owner" element={<OwnerLayout />}>

                    <Route path="dashboard" element={<OwnerDashboard />} />
                    </Route>
                    </Routes>
        </BrowserRouter>
    );
}

export default App;

 
