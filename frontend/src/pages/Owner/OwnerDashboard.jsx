
import { useLocation } from "react-router-dom";
import {  useNavigate } from "react-router-dom";

function OwnerDashboard() {
    const location = useLocation();
    const userdata = location.state;
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-slate-900 p-6">

            <div className="max-w-5xl mx-auto">

                <h1 className="text-3xl font-bold text-white mb-2">
                    Welcome to TurfNest!
                </h1>

                <p className="text-gray-300 mb-8">
                    Manage your sports turf and bookings easily.
                </p>

                <div className="bg-white rounded-xl p-6 mb-6">

                    <h2 className="text-xl font-bold mb-2">
                        Owner Dashboard
                    </h2>

                </div>

                 <div className="bg-white rounded-xl p-6 cursor-pointer" onClick={() => navigate("/owner/manage-venues")}>

                    <div className="bg-white rounded-xl p-6">
                        <h2 className="text-xl font-bold mb-2">
                            Manage Venues
                        </h2>
                        <p className="text-gray-600">
                            Add and manage your sports venues.
                        </p>
                    </div>

                    <div className="bg-white rounded-xl p-6">
                        <h2 className="text-xl font-bold mb-2">
                            Manage Slots
                        </h2>
                        <p className="text-gray-600">
                            Manage available booking slots.
                        </p>
                    </div>

                    <div className="bg-white rounded-xl p-6">
                        <h2 className="text-xl font-bold mb-2">
                            Manage Bookings
                        </h2>
                        <p className="text-gray-600">
                            View and manage player bookings.
                        </p>
                    </div>

                    <div className="bg-white rounded-xl p-6">
                        <h2 className="text-xl font-bold mb-2">
                            Manage Equipment
                        </h2>
                        <p className="text-gray-600">
                            Manage sports equipment rentals.
                        </p>
                    </div>

                    <div className="bg-white rounded-xl p-6">
                        <h2 className="text-xl font-bold mb-2">
                            QR Attendance
                        </h2>
                        <p className="text-gray-600">
                            Verify player attendance using QR codes.
                        </p>
                    </div>

                    <div className="bg-white rounded-xl p-6">
                        <h2 className="text-xl font-bold mb-2">
                            Reports
                        </h2>
                        <p className="text-gray-600">
                            View your venue and booking reports.
                        </p>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default OwnerDashboard;
