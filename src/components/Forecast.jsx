import { format } from 'date-fns';
import { WiDayCloudy, WiDaySunny, WiRain, WiSnow } from 'react-icons/wi';

const SimpleIcon = ({ code }) => {
    if (code === 0) return <WiDaySunny size={24} className='text-warning' />;
    if ([1, 2, 3].includes(code))
        return <WiDayCloudy size={24} className='text-secondary' />;
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code))
        return <WiRain size={24} className='text-info' />;
    if ([71, 73, 75, 77, 85, 86].includes(code))
        return <WiSnow size={24} className='text-info' />;
    return <WiDayCloudy size={24} className='text-secondary' />;
};

const Forecast = ({ data, unit = 'C' }) => {
    if (!data) return null;
    const { hourly, daily } = data;

    const formatTemp = (temp) => {
        return unit === 'F'
            ? Math.round((temp * 9) / 5 + 32)
            : Math.round(temp);
    };

    // Get next 24 hours (starting from current hour index which isn't explicitly passed,
    // but we can assume the first few are past if not filtered.
    // Open-Meteo returns hourly data starting at 00:00 of current day usually.
    // Ideally, we filter by time > current time, but for simplicity, we slice the next 12 from now.
    // A robust solution would compare ISO strings.
    const now = new Date();
    const currentHour = now.getHours();
    // Open meteo returns 0-indexed hours for the requested days.
    // Finding the index that matches current hour (approx).
    // Assuming the array starts at 00:00 today.

    // Create an array of hourly objects for easier mapping
    const next24Hours = hourly.time
        .map((time, index) => ({
            time,
            temp: hourly.temperature_2m[index],
            code: hourly.weather_code[index],
        }))
        .filter((item) => new Date(item.time) > now)
        .slice(0, 12);

    const dailyForecast = daily.time
        .map((time, index) => ({
            time,
            max: daily.temperature_2m_max[index],
            min: daily.temperature_2m_min[index],
            code: daily.weather_code[index],
        }))
        .slice(0, 7); // Next 7 days

    return (
        <div className='row g-4'>
            {/* Hourly Forecast */}
            <div className='col-12'>
                <div className='glass-card p-4'>
                    <h5 className='mb-3 text-muted fw-bold'>Hourly Forecast</h5>
                    <div
                        className='d-flex overflow-auto pb-2'
                        style={{ gap: '1.5rem', scrollbarWidth: 'none' }}
                    >
                        {next24Hours.map((item, idx) => (
                            <div
                                key={idx}
                                className='forecast-item text-center min-w-80px'
                            >
                                <p className='mb-1 text-muted small'>
                                    {format(new Date(item.time), 'ha')}
                                </p>
                                <div className='my-2'>
                                    <SimpleIcon code={item.code} />
                                </div>
                                <p className='mb-0 fw-bold'>
                                    {formatTemp(item.temp)}°
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Daily Forecast */}
            <div className='col-12'>
                <div className='glass-card p-4'>
                    <h5 className='mb-3 text-muted fw-bold'>7-Day Forecast</h5>
                    <div className='d-flex flex-column gap-3'>
                        {dailyForecast.map((item, idx) => (
                            <div
                                key={idx}
                                className='d-flex justify-content-between align-items-center border-bottom border-light pb-2'
                            >
                                <div
                                    className='d-flex align-items-center'
                                    style={{ width: '120px' }}
                                >
                                    <span className='fw-bold'>
                                        {idx === 0
                                            ? 'Today'
                                            : format(
                                                  new Date(item.time),
                                                  'EEEE'
                                              )}
                                    </span>
                                </div>
                                <div className='flex-grow-1 text-center'>
                                    <SimpleIcon code={item.code} />
                                </div>
                                <div
                                    className='d-flex gap-3'
                                    style={{
                                        width: '100px',
                                        justifyContent: 'flex-end',
                                    }}
                                >
                                    <span className='fw-bold'>
                                        {formatTemp(item.max)}°
                                    </span>
                                    <span className='text-muted'>
                                        {formatTemp(item.min)}°
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Forecast;
