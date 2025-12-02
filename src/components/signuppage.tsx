export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">
      
      <div className="w-full max-w-md bg-gray-900/40  border border-gray-800 rounded-2xl p-8 ">
        
        <h1 className="text-3xl font-extrabold text-white text-center mb-8 ">
          Sign Up
        </h1>

        <form className="flex flex-col gap-6">

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              First Name
            </label>
            <input
              type="text"
              required
              placeholder="Enter your first name"
              className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Last Name
            </label>
            <input
              type="text"
              required
              placeholder="Enter your last name"
              className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Username
            </label>
            <input
              type="text"
              required
              placeholder="abc.xyz123"
              className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white"
            />
          </div>
        <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
                Email
            </label>
            <input
                type="email"
                required
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white">
            </input>
        </div> 

        <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
                Password
            </label>
            <input
                type="password"
                required
                placeholder="Enter your password"
                className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white">
            </input>
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
                Confirm Password
            </label>
            <input
                type="password"
                required
                placeholder="Retype your password"
                className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white">
            </input>
        </div>

        <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg mt-6">
          Sign Up
        </button>

        </form>
        <div>
            <p className="text-gray-400 text-sm text-center mt-4">
                Already have an account? 
                <a href="/login" className="text-blue-500 font-medium underline">Log in</a>
            </p>
        </div>
      </div>
    </div>
  );
}
