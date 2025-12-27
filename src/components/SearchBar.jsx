import { useState } from 'react';
import { FiMapPin, FiSearch } from 'react-icons/fi';

const SearchBar = ({ onSearch, onLocation }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query);
        }
    };

    return (
        <form onSubmit={handleSubmit} className='mb-4'>
            <div className='input-group glass-card p-2 border-0'>
                <span className='input-group-text bg-transparent border-0 text-muted'>
                    <FiSearch size={20} />
                </span>
                <input
                    type='text'
                    className='form-control bg-transparent border-0 shadow-none'
                    placeholder='Search for a city...'
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <button
                    type='button'
                    className='btn btn-link text-primary'
                    onClick={onLocation}
                    title='Use current location'
                >
                    <FiMapPin size={20} />
                </button>
            </div>
        </form>
    );
};

export default SearchBar;
