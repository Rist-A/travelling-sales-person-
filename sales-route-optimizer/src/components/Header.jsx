import React from 'react';

const Header = () => {
    return (
        <div className="header">
            <h1>
                <i className="fas fa-route"></i>
                Sales Route Optimizer
            </h1>
            <p>Find the minimum cost path using Dijkstra's Algorithm</p>
        </div>
    );
};

export default Header;