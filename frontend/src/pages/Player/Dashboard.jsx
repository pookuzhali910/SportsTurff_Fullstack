import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../components/FormSchema/api";
  
function Dashboard() {
    const location=useLocation();
    const[userdata,setUserdata]=useState("");
    // function displaydata(){
    //    setUserdata(location.state);
    //    console.log(userdata)
    // }    
    useEffect(()=>{
        setUserdata(location.state);
        console.log(userdata)
    },[])
    const checkendpoint=async()=>{
        const response=await API.get("/api/get");
        console.log(response.data);
    }
    return ( 
        <>
       
        <button onClick={checkendpoint}>click me</button>
        </>
     );
}

export default Dashboard;

import { useLocation } from "react-router-dom";

function Dashboard() {
    const location = useLocation();
    const userdata = location.state;

    return (
       <>
       
        <button onClick={checkendpoint}>click me</button>
        </>
    );
}

 {/*
    export default Dashboard;

import { useLocation } from "react-router-dom";

function Dashboard() {
    const location = useLocation();
    const userdata = location.state;

    return (
       <>
       
        <button onClick={checkendpoint}>click me</button>
        </>
    );
}

<div className="min-h-screen bg-slate-900 p-6">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-3xl font-bold text-white mb-2">
                    Welcome to TurfNest!
                </h1>
                <p className="text-gray-300 mb-8">
                    Find your favourite sports turf and book your game.
                </p>

                <div className="bg-white rounded-xl p-6 mb-6">
                    <h2 className="text-xl font-bold mb-2">
                        Player Dashboard
                    </h2>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    <div className="bg-white rounded-xl p-6">
                        <h2 className="text-xl font-bold mb-2">
                        Find Venue
                        </h2>
                        <p className="text-gray-600">Search and book your favourite sports turf. </p>
                    </div>

                    <div className="bg-white rounded-xl p-6">
                        <h2 className="text-xl font-bold mb-2">My Bookings </h2>
                        <p className="text-gray-600"> View your booked sports slots. </p>
                    </div>

                    <div className="bg-white rounded-xl p-6">
                        <h2 className="text-xl font-bold mb-2"> Open Matches </h2>
                        <p className="text-gray-600"> Create or join a sports match. </p>
                    </div>

                    <div className="bg-white rounded-xl p-6">
                        <h2 className="text-xl font-bold mb-2">  Equipment Rental </h2>
                        <p className="text-gray-600"> Rent the sports equipment you need.</p>
                    </div>

                </div>

            </div>

        </div>
export default Dashboard;*/}
