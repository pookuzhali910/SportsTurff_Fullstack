
import { useState } from "react";

function FindVenue() {
    const [search, setSearch] = useState("");
    const [sport, setSport] = useState("");

    const handleSearch = (e) => {
        e.preventDefault();

        console.log("Location:", search);
        console.log("Sport:", sport);
    };

    return (
        <div className="min-h-screen bg-slate-100 px-5 py-12">

            <div className="max-w-5xl mx-auto">

                <div className="text-center mb-10">
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-800"> Find Your Sports Venue </h1>

                    <p className="text-slate-500 mt-3"> Discover and book your favourite sports venues. </p>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10">

                    <form onSubmit={handleSearch}>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2"> Location </label>

                                <input type="text" placeholder="Enter your location" value={search} onChange={(e) => setSearch(e.target.value)} required className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500" />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2"> Select Sport </label>

                                <select value={sport} onChange={(e) => setSport(e.target.value)} required className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500" >
                                    <option value="">Choose your sport</option>
                                    <option value="Football">Football</option>
                                    <option value="Cricket">Cricket</option>
                                    <option value="Badminton">Badminton</option>
                                </select>
                            </div>

                        </div>

                        <div className="mt-8 text-center">
                            <button type="submit" className="w-full md:w-auto bg-green-600 hover:bg-green-700 text-white font-semibold px-10 py-3 rounded-lg transition duration-300" >
                            Search Venues
                            </button>
                        </div>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default FindVenue;


