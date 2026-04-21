import { useState, useContext } from "react";
import { LoginContext } from "../Context/LoginContext";

export default function Login() {

    const {setUsername,setShowProfile} = useContext(LoginContext)


  return (
    <>
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <div className="bg-white p-6 rounded-2xl shadow-md w-80 text-center">
          <h2 className="text-2xl font-bold mb-4">Login</h2>

          <input
            type="text"
            placeholder="username"
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg mb-3"
          />

          <input
            type="password"
            placeholder="password"
            className="w-full px-3 py-2 border rounded-lg"
          />

          <button
          onClick={() => {setShowProfile(true)}}
            className="w-full mt-4 bg-blue-500 text-white py-2 rounded-lg"
          >
            Login
          </button>
        </div>
    </div>
    
    </>
  );
}