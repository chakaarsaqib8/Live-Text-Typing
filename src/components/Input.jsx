import React, { useState } from 'react';

const Input = () => {
  const [input, setInput] = useState('');

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-200">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
          Live Text Input
        </h2>

        <input
          type="text"
          value={input}
          placeholder="Write something..."
          onChange={(e) => setInput(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
        />

        <p className="mt-4 text-lg text-gray-700 text-center">
          You typed: 
          <span className="font-semibold text-indigo-600"> {input || "..."}</span>
        </p>

      </div>
    </div>
  );
};

export default Input;
