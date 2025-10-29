import React from 'react';
import { locationGraph } from '../utils/dijkstra';

const LocationSelector = ({ startId, setStartId, endId, setEndId, onCalculate, optimalPath }) => {
    return (
        <div className="controls">
            <div className="form-group">
                <label htmlFor="start-location">
                    <i className="fas fa-map-marker-alt"></i> Start Location
                </label>
                <div className="select-wrapper">
                    <select 
                        id="start-location" 
                        value={startId} 
                        onChange={(e) => setStartId(e.target.value)}
                    >
                        <option value="">Select starting point</option>
                        {locationGraph.nodes.map(node => (
                            <option key={node.id} value={node.id}>
                                {node.name}
                            </option>
                        ))}
                    </select>
                    <i className="fas fa-chevron-down"></i>
                </div>
            </div>
            
            <div className="form-group">
                <label htmlFor="end-location">
                    <i className="fas fa-flag-checkered"></i> End Location
                </label>
                <div className="select-wrapper">
                    <select 
                        id="end-location" 
                        value={endId} 
                        onChange={(e) => setEndId(e.target.value)}
                    >
                        <option value="">Select destination</option>
                        {locationGraph.nodes.map(node => (
                            <option key={node.id} value={node.id}>
                                {node.name}
                            </option>
                        ))}
                    </select>
                    <i className="fas fa-chevron-down"></i>
                </div>
            </div>
            
            <button className="btn" onClick={onCalculate}>
                <i className="fas fa-calculator"></i> Find Optimal Route
            </button>
            
            {optimalPath && optimalPath.length > 0 && (
                <div className="quick-summary">
                    <h4><i className="fas fa-bolt"></i> Quick Summary</h4>
                    <div className="summary-item">
                        <span>Route Found:</span>
                        <span>{optimalPath.length} locations</span>
                    </div>
                    <div className="summary-item">
                        <span>Total Segments:</span>
                        <span>{optimalPath.length - 1}</span>
                    </div>
                </div>
            )}
            
            <div className="location-stats">
                <div className="stat-card">
                    <i className="fas fa-location-dot"></i>
                    <div>
                        <h4>{locationGraph.nodes.length}</h4>
                        <p>Locations</p>
                    </div>
                </div>
                <div className="stat-card">
                    <i className="fas fa-road"></i>
                    <div>
                        <h4>{locationGraph.edges.length}</h4>
                        <p>Routes</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LocationSelector;