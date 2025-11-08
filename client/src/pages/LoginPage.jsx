import React, { useState } from "react"
import assets from "../assets/assets"

const LoginPage = () => {

  const [currState, setCurrState] = useState("Sign up")
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [bio, setBio] = useState("")
  const [isDataSubmitted, setIsDataSubmitted] = useState(false)

  // Submit Form Function 
  const onSubmitHandler = (event) => {
    event.preventDefault()

    if (currState === "Sign up" && !isDataSubmitted) {
      setIsDataSubmitted(true)
      return
    }
  }

  return (
    <div className="min-h-screen bg-cover bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl">

      {/* Left */}
      <img src={assets.text_logo} className="w-[min(30vw,250px)]" alt="BunnyChat Logo" />

      {/* Right */}
      <form onSubmit={onSubmitHandler} className="border-2 bg-white/10 text-white border-gray-500 p-6 flex flex-col gap-6 rounded-lg shadow-lg">
        <h2 className="font-medium text-2xl flex justify-between items-center">
          {currState}
          {isDataSubmitted &&
            <img src={assets.arrow_icon}
              onClick={() => setIsDataSubmitted(false)}
              className="w-5 cursor-pointer" alt="Toggle"
            />
          }
        </h2>

        {/* SignUpState - Displays only if it's signup state */}
        {currState === "Sign up" && !isDataSubmitted && (
          // Name Form Input
          <input onChange={(e) => setFullName(e.target.value)} value={fullName} type="text" className="p-2 border border-gray-500 rounded-md focus:outline-none bg-transparent" placeholder="Full Name" required
          />
        )}

        {!isDataSubmitted && (
          <>
            {/* Email Form Input */}
            <input onChange={(e) => setEmail(e.target.value)} value={email} type="email" placeholder="Email Address" required className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-transparent"
            />
            {/* Password Form Input */}
            <input onChange={(e) => setPassword(e.target.value)} value={password} type="password" placeholder="Create a password" required className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-transparent"
            />
          </>
        )}

        {currState === "Sign up" && isDataSubmitted && (
          // Bio TextArea Form Input
          <textarea onChange={(e) => setBio(e.target.value)} value={bio} rows={4} className="p-4 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-transparent" placeholder="Provide a short bio..." required></textarea>
        )}

        {/* Submit Form Button */}
        <button type="submit" className="py-3 bg-gradient-to-r from-purple-400 to-violet-600 text-white rounded-md cursor-pointer">
          {currState === "Sign up" ? "Create Account" : "Login Now"}
        </button>

        {/* Agree to terms of use */}
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <input type="checkbox" />
          <p>Agree to the terms of use & privacy policy.</p>
        </div>

        {/* Create account or Log In */}
        <div className="flex flex-col gap-2">
          {currState === "Sign up" ? (
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <span onClick={() => { setCurrState("Login"); setIsDataSubmitted(false) }} className="font-medium text-violet-500 cursor-pointer">
                Login here
              </span>
            </p>
          ) : (
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <span onClick={() => { setCurrState("Sign up") }} className="font-medium text-violet-500 cursor-pointer">
                Create account
              </span>
            </p>
          )}
        </div>
      </form >
    </div >
  )
}

export default LoginPage
