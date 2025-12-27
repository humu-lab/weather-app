import { FiActivity, FiDroplet, FiThermometer, FiWind } from 'react-icons/fi';
import {
    WiDayCloudy,
    WiDaySunny,
    WiFog,
    WiRain,
    WiSnow,
    WiThunderstorm,
} from 'react-icons/wi';
import { getWeatherCondition } from '../services/weatherService';

const WeatherIcon = ({ code, isDay }) => {
    // Simple mapping based on WMO codes
    if (code === 0)
        return isDay ? (
            <WiDaySunny size={90} className='text-warning' />
        ) : (
            <WiDaySunny size={90} className='text-white' />
        ); // Clear
    if ([1, 2, 3].includes(code))
        return <WiDayCloudy size={90} className='text-secondary' />;
    if ([45, 48].includes(code))
        return <WiFog size={90} className='text-secondary' />;
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code))
        return <WiRain size={90} className='text-info' />;
    if ([71, 73, 75, 77, 85, 86].includes(code))
        return <WiSnow size={90} className='text-white' />;
    if ([95, 96, 99].includes(code))
        return <WiThunderstorm size={90} className='text-danger' />;
    return <WiDaySunny size={90} className='text-warning' />;
};

const CurrentWeather = ({ data, unit = 'C' }) => {
    if (!data || !data.current) return null;

    const {
        temperature_2m,
        weather_code,
        relative_humidity_2m,
        start_time,
        is_day,
        wind_speed_10m,
        apparent_temperature,
        surface_pressure,
    } = data.current;
    const condition = getWeatherCondition(weather_code);

    const formatTemp = (temp) => {
        return unit === 'F'
            ? Math.round((temp * 9) / 5 + 32)
            : Math.round(temp);
    };

    return (
        <div className='glass-card p-4 mb-4 animate__animated animate__fadeIn'>
            <div className='row align-items-center text-center text-md-start'>
                <div className='col-md-6 mb-3 mb-md-0 d-flex flex-column align-items-center align-items-md-start'>
                    <div className='d-flex align-items-center'>
                        <WeatherIcon code={weather_code} isDay={is_day} />
                        <div className='ms-3'>
                            <h1 className='display-3 fw-bold mb-0'>
                                {formatTemp(temperature_2m)}°{unit}
                            </h1>
                            <p className='lead text-muted mb-0'>{condition}</p>
                        </div>
                    </div>
                </div>

                <div className='col-md-6'>
                    <div className='row g-3'>
                        <div className='col-6'>
                            <div className='d-flex align-items-center p-3 bg-white bg-opacity-25 rounded-3'>
                                <FiThermometer
                                    size={24}
                                    className='text-warning me-2'
                                />
                                <div>
                                    <small className='text-muted d-block'>
                                        Feels Like
                                    </small>
                                    <span className='fw-bold'>
                                        {formatTemp(apparent_temperature)}°
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className='col-6'>
                            <div className='d-flex align-items-center p-3 bg-white bg-opacity-25 rounded-3'>
                                <FiDroplet
                                    size={24}
                                    className='text-info me-2'
                                />
                                <div>
                                    <small className='text-muted d-block'>
                                        Humidity
                                    </small>
                                    <span className='fw-bold'>
                                        {relative_humidity_2m}%
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className='col-6'>
                            <div className='d-flex align-items-center p-3 bg-white bg-opacity-25 rounded-3'>
                                <FiWind
                                    size={24}
                                    className='text-primary me-2'
                                />
                                <div>
                                    <small className='text-muted d-block'>
                                        Wind
                                    </small>
                                    <span className='fw-bold'>
                                        {wind_speed_10m} km/h
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className='col-6'>
                            <div className='d-flex align-items-center p-3 bg-white bg-opacity-25 rounded-3'>
                                <FiActivity
                                    size={24}
                                    className='text-success me-2'
                                />
                                <div>
                                    <small className='text-muted d-block'>
                                        Pressure
                                    </small>
                                    <span className='fw-bold'>
                                        {surface_pressure} hPa
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CurrentWeather;
