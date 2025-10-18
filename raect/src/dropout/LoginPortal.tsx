// src/dropout/LoginPortal.tsx

import React from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPortal: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    // Here you can later add real login validation
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-900 text-white">
      <div className="p-8 bg-white/10 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl mb-6 text-cyan-400 text-center">/DROPOUT DETECTIVE</h2>

        <input
          type="text"
          placeholder="Username"
          className="w-full p-2 mb-4 bg-gray-800 border border-gray-700 rounded text-white"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-6 bg-gray-800 border border-gray-700 rounded text-white"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-cyan-500 hover:bg-cyan-600 text-white p-2 rounded"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default LoginPortal;

