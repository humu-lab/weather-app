import { useEffect, useState } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import SearchBar from './components/SearchBar';
import { getCityCoordinates, getWeather } from './services/weatherService';

function App() {
    const [weatherData, setWeatherData] = useState(null);
    const [locationName, setLocationName] = useState('Local Weather');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [darkMode, setDarkMode] = useState(false);
    const [unit, setUnit] = useState('C'); // 'C' or 'F'

    // Fetch weather on mount (default or geo)
    useEffect(() => {
        handleCurrentLocation();
        // Check system preference for dark mode
        if (
            window.matchMedia &&
            window.matchMedia('(prefers-color-scheme: dark)').matches
        ) {
            setDarkMode(true);
        }
    }, []);

    // Update body class for dark mode
    useEffect(() => {
        if (darkMode) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
    }, [darkMode]);

    const fetchWeather = async (lat, lon, name) => {
        setLoading(true);
        setError(null);
        try {
            const data = await getWeather(lat, lon);
            setWeatherData(data);
            if (name) setLocationName(name);
        } catch (err) {
            setError('Failed to fetch weather data. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (query) => {
        setLoading(true);
        setError(null);
        try {
            const results = await getCityCoordinates(query);
            if (results.length > 0) {
                const { latitude, longitude, name, country } = results[0];
                await fetchWeather(latitude, longitude, `${name}, ${country}`);
            } else {
                setError('City not found. Please try another name.');
            }
        } catch (err) {
            setError('Error searching for city.');
        } finally {
            setLoading(false);
        }
    };

    const handleCurrentLocation = () => {
        if (navigator.geolocation) {
            setLoading(true);
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const { latitude, longitude } = position.coords;
                    // Optionally reverse geocode to get city name, but for now use "My Location"
                    // or fetch name via API if supported
                    await fetchWeather(latitude, longitude, 'My Location');
                    setLoading(false);
                },
                (err) => {
                    setError(
                        'Location access denied. Please search for a city.'
                    );
                    setLoading(false);
                }
            );
        } else {
            setError('Geolocation is not supported by your browser.');
        }
    };

    const toggleTheme = () => setDarkMode(!darkMode);
    const toggleUnit = () => setUnit(unit === 'C' ? 'F' : 'C');

    return (
        <div className='container py-4'>
            <div className='row justify-content-center'>
                <div className='col-lg-8 col-xl-6'>
                    {/* Header */}
                    <div className='d-flex justify-content-between align-items-center mb-4'>
                        <h3 className='fw-bold mb-0'>Weather App</h3>
                        <div className='d-flex gap-2'>
                            <button
                                onClick={toggleUnit}
                                className='btn btn-sm btn-outline-secondary rounded-pill'
                            >
                                °{unit}
                            </button>
                            <button
                                onClick={toggleTheme}
                                className='btn btn-sm btn-outline-secondary rounded-circle p-2 d-flex align-items-center justify-content-center'
                                style={{ width: 34, height: 34 }}
                            >
                                {darkMode ? <FiSun /> : <FiMoon />}
                            </button>
                        </div>
                    </div>

                    <SearchBar
                        onSearch={handleSearch}
                        onLocation={handleCurrentLocation}
                    />

                    {error && (
                        <div className='alert alert-danger rounded-3 border-0 shadow-sm mb-4'>
                            {error}
                        </div>
                    )}

                    {loading ? (
                        <div className='glass-card p-5 text-center'>
                            <div
                                className='spinner-border text-primary'
                                role='status'
                            >
                                <span className='visually-hidden'>
                                    Loading...
                                </span>
                            </div>
                            <p className='mt-3 text-muted'>
                                Fetching forecast...
                            </p>
                        </div>
                    ) : (
                        <>
                            {weatherData && (
                                <>
                                    <div className='text-center mb-4'>
                                        <h2 className='fw-bold'>
                                            {locationName}
                                        </h2>
                                        <p className='text-muted small'>
                                            Updated just now
                                        </p>
                                    </div>
                                    <CurrentWeather
                                        data={weatherData}
                                        unit={unit}
                                    />
                                    <Forecast data={weatherData} unit={unit} />
                                </>
                            )}
                        </>
                    )}

                    <div className='text-center mt-5 text-muted small opacity-50'>
                        Powered by Open-Meteo
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
