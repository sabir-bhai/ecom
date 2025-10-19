import React, { useState } from "react";

function Login()
{
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }
   
    console.log("Login Submitted:", { email, password });
    alert(`Welcome ${email}`);
  };

  return (
    <div className="flex h-screen justify-center items-center bg-[url('/src/Picture/Log.jpg')] transition-opacity duration-700 opacity-100 bg-cover bg-center bg-no-repeat">
      <div className="bg-white/10 shadow-lg rounded-2xl p-8 w-full max-w-md  ">
        <h2 className="text-2xl font-bold text-center text-white mb-6">Login</h2>
        <form onSubmit={handleSubmit} className="space-y-4 ">
          <div>
            <label className="block text-sm font-medium text-white text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              className="w-full bg-white/10 border text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              className="w-full border text-white bg-white/10 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600/80 hover:bg-blue-700 text-white py-2 rounded-lg transition"
          >
            Login
          </button>
        </form>

        <p className="text-sm text-center mt-4 text-white">
          Don’t have an account?{" "}
          <a href="/register" className="text-base text-cyan-300 hover:underline">
            Register
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
