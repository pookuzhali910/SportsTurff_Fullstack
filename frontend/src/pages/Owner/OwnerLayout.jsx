
import { Outlet } from "react-router-dom";

function OwnerLayout() {
    return (
        <div>
            {/*<h1>Owner Dashboard</h1>*/}
            <Outlet />
        </div>
    );
}

export default OwnerLayout;
