import React, { useState, useEffect } from 'react';

interface LoginPageProps {
    onLogin: (username: string, location: { lat: number; lon: number } | null) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [locationStatus, setLocationStatus] = useState<'idle' | 'detecting' | 'success' | 'error'>('idle');
    const [location, setLocation] = useState<{ lat: number; lon: number } | null>(null);
    const [locationError, setLocationError] = useState<string>('');

    useEffect(() => {
        detectLocation();
    }, []);

    const detectLocation = () => {
        setLocationStatus('detecting');
        setLocationError('');

        if (!navigator.geolocation) {
            setLocationStatus('error');
            setLocationError('Geolocation is not supported by your browser.');
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    lat: position.coords.latitude,
                    lon: position.coords.longitude,
                });
                setLocationStatus('success');
            },
            (error) => {
                setLocationStatus('error');
                let errorMsg = 'Unable to retrieve your location.';
                if (error.code === error.PERMISSION_DENIED) {
                    errorMsg = 'Location access denied. Please enable permissions.';
                } else if (error.code === error.POSITION_UNAVAILABLE) {
                    errorMsg = 'Location information is unavailable.';
                } else if (error.code === error.TIMEOUT) {
                    errorMsg = 'The request to get user location timed out.';
                }
                setLocationError(errorMsg);
            }
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (username.trim()) {
            onLogin(username, location);
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-gray-900 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-600/20 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-red-600/20 rounded-full blur-[100px]"></div>
            </div>

            <div className="z-10 w-full max-w-md p-8 bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-2xl shadow-2xl">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400 mb-2">
                        Wildfire Intelligence
                    </h1>
                    <p className="text-gray-400 text-sm">Secure Access Portal</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-2">
                            Username
                        </label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none text-white placeholder-gray-500 transition-all"
                            placeholder="Enter your username"
                            required
                        />
                    </div>

                    <div className="bg-gray-900/30 rounded-lg p-4 border border-gray-700/50">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-gray-400">Location Status</span>
                            {locationStatus === 'detecting' && (
                                <span className="text-xs text-blue-400 flex items-center gap-1">
                                    <svg className="animate-spin h-3 w-3" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8-0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Detecting...
                                </span>
                            )}
                            {locationStatus === 'success' && (
                                <span className="text-xs text-green-400 flex items-center gap-1">
                                    <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                    </svg>
                                    Detected
                                </span>
                            )}
                            {locationStatus === 'error' && (
                                <button
                                    type="button"
                                    onClick={detectLocation}
                                    className="text-xs text-red-400 hover:text-red-300 underline"
                                >
                                    Retry
                                </button>
                            )}
                        </div>

                        {locationStatus === 'success' && location && (
                            <div className="text-xs text-gray-500 font-mono">
                                {location.lat.toFixed(4)}, {location.lon.toFixed(4)}
                            </div>
                        )}

                        {locationStatus === 'error' && (
                            <div className="text-xs text-red-400/80 mt-1">
                                {locationError}
                            </div>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={!username.trim()}
                        className="w-full py-3 px-4 bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white font-semibold rounded-lg shadow-lg transform transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                        Log In
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
