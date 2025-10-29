import React, { useState } from 'react';
import Header from './components/Header';
import GraphVisualization from './components/GraphVisualization';
import LocationSelector from './components/LocationSelector';
import Results from './components/Results';
import { dijkstra, locationGraph } from './utils/dijkstra';
import './App.css';

function App() {
    const [startId, setStartId] = useState("");
    const [endId, setEndId] = useState("");
    const [optimalPath, setOptimalPath] = useState(null);
    const [totalCost, setTotalCost] = useState(0);

    const calculateOptimalPath = () => {
        if (!startId || !endId) {
            alert("Please select both start and end locations");
            return;
        }

        const result = dijkstra(locationGraph, parseInt(startId), parseInt(endId));
        
        if (result.path.length === 0) {
            alert("No path found between the selected locations");
            return;
        }

        setOptimalPath(result.path);
        setTotalCost(result.cost);
    };

    return (
        <div className="app-container">
            <Header />
            <div className="main-content">
                <LocationSelector 
                    startId={startId}
                    setStartId={setStartId}
                    endId={endId}
                    setEndId={setEndId}
                    onCalculate={calculateOptimalPath}
                    optimalPath={optimalPath}
                />
                <div className="visualization-area">
                    <GraphVisualization 
                        startId={startId}
                        endId={endId}
                        optimalPath={optimalPath}
                    />
                    <Results 
                        optimalPath={optimalPath}
                        totalCost={totalCost}
                        startId={startId}
                        endId={endId}
                    />
                </div>
            </div>
            <div className="footer">
                <p>Sales Route Optimizer &copy; {new Date().getFullYear()} | Using Dijkstra's Algorithm for Minimum Cost Path</p>
            </div>
        </div>
    );
}

export default App;