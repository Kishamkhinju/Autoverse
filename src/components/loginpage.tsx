export default function loginPageComponent(){
    return(
        <div className="min-h-screen bg-black flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-gray-900/40  border border-gray-800 rounded-2xl p-8">

                <h1 className="text-2xl font-bold text-gray-300 text-center md-10">
                    Welcome!!
                </h1>

                <form className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">
                            Email
                        </label>
                        <input 
                            type="email"
                            required
                            placeholder="Enter your Email"
                            className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700">
                        </input>
                    </div>

                   <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">
                            Password
                        </label>
                        <input 
                            type="password"
                            required
                            placeholder="Enter your Password"
                            className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700">
                        </input>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg">
                        Log In
                    </button>                   
                </form>
            </div>
        </div>
    );
}
