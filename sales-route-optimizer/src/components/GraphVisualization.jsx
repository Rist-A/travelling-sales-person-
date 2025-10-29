import React, { useRef, useEffect, useState, useCallback } from 'react';
import { locationGraph } from '../utils/dijkstra';

const GraphVisualization = ({ startId, endId, optimalPath }) => {
    const containerRef = useRef(null);
    const [containerSize, setContainerSize] = useState({ width: 800, height: 400 });
    const [transform, setTransform] = useState({ x: 0, y: 0, scale: 1 });
    const [isDragging, setIsDragging] = useState(false);
    const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const updateSize = () => {
            if (containerRef.current) {
                const { width, height } = containerRef.current.getBoundingClientRect();
                setContainerSize({ width, height });
            }
        };

        updateSize();
        window.addEventListener('resize', updateSize);
        
        const resizeObserver = new ResizeObserver(updateSize);
        if (containerRef.current) {
            resizeObserver.observe(containerRef.current);
        }

        return () => {
            window.removeEventListener('resize', updateSize);
            resizeObserver.disconnect();
        };
    }, [optimalPath]);

    // Zoom functionality
    const handleWheel = useCallback((e) => {
        e.preventDefault();
        const zoomIntensity = 0.1;
        const wheel = e.deltaY < 0 ? 1 : -1;
        const zoom = Math.exp(wheel * zoomIntensity);
        
        setTransform(prev => ({
            ...prev,
            scale: Math.max(0.5, Math.min(3, prev.scale * zoom))
        }));
    }, []);

    // Pan functionality
    const handleMouseDown = useCallback((e) => {
        if (e.button !== 0) return; // Only left click
        setIsDragging(true);
        setLastMousePos({ x: e.clientX, y: e.clientY });
        e.currentTarget.style.cursor = 'grabbing';
    }, []);

    const handleMouseMove = useCallback((e) => {
        if (!isDragging) return;
        
        const deltaX = e.clientX - lastMousePos.x;
        const deltaY = e.clientY - lastMousePos.y;
        
        setTransform(prev => ({
            ...prev,
            x: prev.x + deltaX,
            y: prev.y + deltaY
        }));
        
        setLastMousePos({ x: e.clientX, y: e.clientY });
    }, [isDragging, lastMousePos]);

    const handleMouseUp = useCallback((e) => {
        setIsDragging(false);
        e.currentTarget.style.cursor = 'grab';
    }, []);

    const resetView = useCallback(() => {
        setTransform({ x: 0, y: 0, scale: 1 });
    }, []);

    const renderEdges = () => {
        return locationGraph.edges.map((edge, index) => {
            const fromNode = locationGraph.nodes.find(n => n.id === edge.from);
            const toNode = locationGraph.nodes.find(n => n.id === edge.to);
            
            if (!fromNode || !toNode) return null;
            
            const isOptimal = optimalPath && optimalPath.some((node, i) => 
                i < optimalPath.length - 1 && 
                ((node === edge.from && optimalPath[i + 1] === edge.to) || 
                 (node === edge.to && optimalPath[i + 1] === edge.from))
            );
            
            const fromX = (fromNode.x / 100) * containerSize.width;
            const fromY = (fromNode.y / 100) * containerSize.height;
            const toX = (toNode.x / 100) * containerSize.width;
            const toY = (toNode.y / 100) * containerSize.height;
            
            const dx = toX - fromX;
            const dy = toY - fromY;
            const length = Math.sqrt(dx * dx + dy * dy);
            const angle = Math.atan2(dy, dx) * 180 / Math.PI;
            
            const midX = (fromX + toX) / 2;
            const midY = (fromY + toY) / 2;
            
            return (
                <div key={index}>
                    <div 
                        className={`edge ${isOptimal ? 'edge-optimal' : ''}`}
                        style={{
                            width: `${length}px`,
                            left: `${fromX}px`,
                            top: `${fromY}px`,
                            transform: `rotate(${angle}deg)`
                        }}
                    />
                    {isOptimal && (
                        <div 
                            className="edge-cost"
                            style={{
                                left: `${midX}px`,
                                top: `${midY}px`,
                                transform: 'translate(-50%, -50%)'
                            }}
                        >
                            {edge.cost}ብር
                        </div>
                    )}
                </div>
            );
        });
    };

    const renderNodes = () => {
        return locationGraph.nodes.map(node => {
            const isStart = node.id === parseInt(startId);
            const isEnd = node.id === parseInt(endId);
            const isInOptimalPath = optimalPath && optimalPath.includes(node.id);
            
            let nodeClass = 'node';
            if (isStart) nodeClass += ' node-start';
            else if (isEnd) nodeClass += ' node-end';
            else if (isInOptimalPath) nodeClass += ' node-optimal';
            else nodeClass += ' node-intermediate';
            
            const nodeX = (node.x / 100) * containerSize.width;
            const nodeY = (node.y / 100) * containerSize.height;
            
            return (
                <div
                    key={node.id}
                    className={nodeClass}
                    style={{
                        left: `${nodeX}px`,
                        top: `${nodeY}px`,
                        transform: 'translate(-50%, -50%)'
                    }}
                    title={`${node.name} (ID: ${node.id})`}
                >
                    {node.id}
                    <div className="node-label">{node.name}</div>
                </div>
            );
        });
    };

    return (
        <div className="graph-container" ref={containerRef}>
            <div className="graph-controls">
                <button className="control-btn" onClick={resetView} title="Reset View">
                    <i className="fas fa-crosshairs"></i>
                </button>
                <div className="zoom-info">
                    {Math.round(transform.scale * 100)}%
                </div>
            </div>
            
            <div 
                className="graph-inner"
                style={{
                    transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
                    cursor: isDragging ? 'grabbing' : 'grab'
                }}
                onWheel={handleWheel}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
            >
                {renderEdges()}
                {renderNodes()}
            </div>
            
            {optimalPath && optimalPath.length > 0 && (
                <div className="graph-legend">
                    <div className="legend-item">
                        <div className="legend-color node-start"></div>
                        <span>Start</span>
                    </div>
                    <div className="legend-item">
                        <div className="legend-color node-end"></div>
                        <span>End</span>
                    </div>
                    <div className="legend-item">
                        <div className="legend-color node-optimal"></div>
                        <span>Optimal Path</span>
                    </div>
                </div>
            )}
            
            <div className="graph-instructions">
                <i className="fas fa-mouse"></i>
                <span>Scroll to zoom • Drag to pan</span>
            </div>
        </div>
    );
};

export default GraphVisualization;