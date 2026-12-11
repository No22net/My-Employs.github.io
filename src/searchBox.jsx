import React from 'react';

const Searchbox = ({ searchChange }) => {
    return (
        <div className="search-box">
            <input
                type="search"
                placeholder="Search employees"
                aria-label="Search employees"
                onChange={searchChange}
            />
        </div>
    );
};

export default Searchbox;
