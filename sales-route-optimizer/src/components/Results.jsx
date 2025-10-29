import React from 'react';
import { locationGraph } from '../utils/dijkstra';

const Results = ({ optimalPath, totalCost, startId, endId }) => {
    if (!optimalPath || optimalPath.length === 0) {
        return (
            <div className="results">
                <div className="welcome-state">
                    <div className="welcome-icon">
                        <i className="fas fa-route"></i>
                    </div>
                    <h3>Ready to Find Your Optimal Route</h3>
                    <p>Select locations and click "Find Optimal Route" to begin</p>
                </div>
            </div>
        );
    }

    const getNodeName = (id) => {
        const node = locationGraph.nodes.find(n => n.id === id);
        return node ? node.name : `Location ${id}`;
    };

    const getEdgeCost = (fromId, toId) => {
        const edge = locationGraph.edges.find(e => 
            (e.from === fromId && e.to === toId) || 
            (e.from === toId && e.to === fromId)
        );
        return edge ? edge.cost : 0;
    };

    return (
        <div className="results">
            {/* Header with Total Cost */}
            <div className="results-header">
                <div className="header-content">
                    <h3>
                        <i className="fas fa-check-circle"></i>
                        Optimal Path Found
                    </h3>
                    <div className="total-cost-display">
                        <span className="cost-label">Total Cost:</span>
                        <span className="cost-amount">{totalCost} ብር</span>
                    </div>
                </div>
            </div>

            {/* Route Sequence */}
            <div className="route-sequence-section">
                <div className="sequence-header">
                    <i className="fas fa-map-signs"></i>
                    <h4>Route Sequence</h4>
                </div>
                
                <div className="path-sequence">
                    {optimalPath.map((nodeId, index) => {
                        const isStart = index === 0;
                        const isEnd = index === optimalPath.length - 1;
                        const segmentCost = index > 0 ? getEdgeCost(optimalPath[index - 1], nodeId) : 0;
                        
                        return (
                            <div key={nodeId} className="path-step">
                                {/* Location Circle */}
                                <div className={`location-circle ${isStart ? 'start' : isEnd ? 'end' : 'mid'}`}>
                                    {isStart ? (
                                        <i className="fas fa-play"></i>
                                    ) : isEnd ? (
                                        <i className="fas fa-flag"></i>
                                    ) : (
                                        <span>{index}</span>
                                    )}
                                </div>
                                
                                {/* Location Name and Cost */}
                                <div className="location-info">
                                    <div className="location-name">{getNodeName(nodeId)}</div>
                                    {index > 0 && (
                                        <div className="segment-cost">
                                            +{segmentCost} ብር
                                        </div>
                                    )}
                                </div>
                                
                                {/* Arrow (except for last item) */}
                                {index < optimalPath.length - 1 && (
                                    <div className="path-arrow">
                                        <i className="fas fa-arrow-right"></i>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Quick Summary */}
            <div className="quick-summary">
                <div className="summary-item">
                    <i className="fas fa-road"></i>
                    <div>
                        <div className="summary-value">{optimalPath.length - 1} segments</div>
                        <div className="summary-label">Route Length</div>
                    </div>
                </div>
                <div className="summary-item">
                    <i className="fas fa-clock"></i>
                    <div>
                        <div className="summary-value">~{(optimalPath.length - 1) * 5} min</div>
                        <div className="summary-label">Estimated Time</div>
                    </div>
                </div>
                <div className="summary-item">
                    <i className="fas fa-map-marker-alt"></i>
                    <div>
                        <div className="summary-value">{optimalPath.length} stops</div>
                        <div className="summary-label">Total Stops</div>
                    </div>
                </div>
            </div>

            {/* Cost Breakdown */}
            <div className="simple-cost-breakdown">
                <div className="breakdown-header">
                    <i className="fas fa-receipt"></i>
                    <h4>Cost Breakdown</h4>
                </div>
                <div className="cost-items">
                    {optimalPath.slice(0, -1).map((nodeId, index) => {
                        const nextNodeId = optimalPath[index + 1];
                        const cost = getEdgeCost(nodeId, nextNodeId);
                        
                        return (
                            <div key={index} className="cost-item">
                                <div className="route-segment">
                                    <span className="from">{getNodeName(nodeId)}</span>
                                    <i className="fas fa-arrow-right"></i>
                                    <span className="to">{getNodeName(nextNodeId)}</span>
                                </div>
                                <div className="cost">{cost} ብር</div>
                            </div>
                        );
                    })}
                </div>
                <div className="cost-total">
                    <div className="total-line"></div>
                    <div className="final-total">
                        <span>Total Transportation Cost</span>
                        <span className="total-amount">{totalCost} ብር</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Results;