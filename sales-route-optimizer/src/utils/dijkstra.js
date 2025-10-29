// Dijkstra's algorithm implementation
export const dijkstra = (graph, startId, endId) => {
    const distances = {};
    const previous = {};
    const nodes = new Set();
    
    // Initialize distances
    graph.nodes.forEach(node => {
        distances[node.id] = Infinity;
        previous[node.id] = null;
        nodes.add(node.id);
    });
    distances[startId] = 0;
    
    while (nodes.size > 0) {
        // Find node with smallest distance
        let current = null;
        nodes.forEach(node => {
            if (current === null || distances[node] < distances[current]) {
                current = node;
            }
        });
        
        if (current === endId) break;
        
        nodes.delete(current);
        
        // Update distances to neighbors
        graph.edges
            .filter(edge => edge.from === current || edge.to === current)
            .forEach(edge => {
                const neighbor = edge.from === current ? edge.to : edge.from;
                if (!nodes.has(neighbor)) return;
                
                const alt = distances[current] + edge.cost;
                if (alt < distances[neighbor]) {
                    distances[neighbor] = alt;
                    previous[neighbor] = current;
                }
            });
    }
    
    // Build path
    const path = [];
    let current = endId;
    while (current !== null) {
        path.unshift(current);
        current = previous[current];
    }
    
    return {
        path: path.length > 1 ? path : [],
        cost: distances[endId]
    };
};

// Updated Graph data with better spatial distribution
export const locationGraph = {
    nodes: [
        // Row 1 - Top (Northern areas)
        { id: 1, name: "Furi", x: 10, y: 10 },
        { id: 16, name: "NOC", x: 25, y: 15 },
        { id: 17, name: "Welete", x: 40, y: 10 },
        { id: 18, name: "Kenteri 2", x: 60, y: 15 },
        { id: 9, name: "Kenteri", x: 80, y: 10 },
        
        // Row 2 - Upper Middle
        { id: 12, name: "Jemo 3", x: 15, y: 30 },
        { id: 2, name: "Jemo 1", x: 35, y: 25 },
        { id: 6, name: "Ayertena", x: 55, y: 30 },
        { id: 14, name: "Tor Hayloch", x: 75, y: 25 },
        
        // Row 3 - Center (Main connections)
        { id: 15, name: "Gofa", x: 10, y: 50 },
        { id: 7, name: "Mikael", x: 30, y: 45 },
        { id: 3, name: "Atobis Tera", x: 50, y: 50 },
        { id: 4, name: "Mexico", x: 70, y: 45 },
        { id: 5, name: "Megenaga", x: 90, y: 50 },
        
        // Row 4 - Lower Middle
        { id: 13, name: "Garment", x: 40, y: 65 },
        { id: 8, name: "4 Kilo", x: 60, y: 70 },
        
        // Row 5 - Bottom (Southern areas)
        { id: 10, name: "6 Kilo", x: 80, y: 85 },
        { id: 11, name: "Piyasa", x: 90, y: 90 }
    ],
    edges: [
        // From Furi connections
        { from: 1, to: 2, cost: 15 },   // Furi -> Jemo 1
        { from: 1, to: 12, cost: 10 },  // Furi -> Jemo 3
        { from: 1, to: 6, cost: 30 },   // Furi -> Ayertena
        { from: 1, to: 15, cost: 40 },  // Furi -> Gofa
        { from: 1, to: 16, cost: 10 },  // Furi -> NOC
        { from: 1, to: 9, cost: 20 },   // Furi -> Kenteri
        { from: 1, to: 17, cost: 20 },  // Furi -> Welete

        // From Jemo 1 connections
        { from: 2, to: 3, cost: 40 },   // Jemo 1 -> Atobis Tera
        { from: 2, to: 4, cost: 30 },   // Jemo 1 -> Mexico
        { from: 2, to: 5, cost: 60 },   // Jemo 1 -> Megenaga
        { from: 2, to: 6, cost: 20 },   // Jemo 1 -> Ayertena
        { from: 2, to: 7, cost: 10 },   // Jemo 1 -> Mikael

        // From Atobis Tera connections
        { from: 3, to: 8, cost: 15 },   // Atobis Tera -> 4 Kilo
        { from: 3, to: 9, cost: 60 },   // Atobis Tera -> Kenteri
        { from: 3, to: 10, cost: 20 },  // Atobis Tera -> 6 Kilo
        { from: 3, to: 5, cost: 25 },   // Atobis Tera -> Megenaga

        // From Mexico connections
        { from: 4, to: 5, cost: 15 },   // Mexico -> Megenaga
        { from: 4, to: 8, cost: 15 },   // Mexico -> 4 Kilo
        { from: 4, to: 10, cost: 20 },  // Mexico -> 6 Kilo
        { from: 4, to: 11, cost: 15 },  // Mexico -> Piyasa

        // From Megenaga connections
        { from: 5, to: 4, cost: 15 },   // Megenaga -> Mexico
        { from: 5, to: 10, cost: 20 },  // Megenaga -> 6 Kilo
        { from: 5, to: 8, cost: 15 },   // Megenaga -> 4 Kilo
        { from: 5, to: 11, cost: 25 },  // Megenaga -> Piyasa

        // From Jemo 3 connections
        { from: 12, to: 2, cost: 10 },  // Jemo 3 -> Jemo 1
        { from: 12, to: 13, cost: 30 }, // Jemo 3 -> Garment
        { from: 12, to: 4, cost: 30 },  // Jemo 3 -> Mexico
        { from: 12, to: 5, cost: 60 },  // Jemo 3 -> Megenaga

        // From Ayertena connections
        { from: 6, to: 4, cost: 25 },   // Ayertena -> Mexico
        { from: 6, to: 14, cost: 20 },  // Ayertena -> Tor Hayloch

        // From Tor Hayloch connections
        { from: 14, to: 4, cost: 10 },  // Tor Hayloch -> Mexico

        // From Gofa connections
        { from: 15, to: 4, cost: 15 },  // Gofa -> Mexico

        // From NOC connections
        { from: 16, to: 17, cost: 10 }, // NOC -> Welete
        { from: 16, to: 9, cost: 10 },  // NOC -> Kenteri

        // From Welete connections
        { from: 17, to: 6, cost: 10 },  // Welete -> Ayertena

        // Additional connections for better routing
        { from: 9, to: 10, cost: 25 },  // Kenteri -> 6 Kilo
        { from: 13, to: 4, cost: 20 },  // Garment -> Mexico
        { from: 18, to: 4, cost: 15 },  // Kenteri 2 -> Mexico
        
        // // Cross-connections for better flow
        // { from: 7, to: 3, cost: 15 },   // Mikael -> Atobis Tera
        // { from: 14, to: 8, cost: 20 },  // Tor Hayloch -> 4 Kilo
        // { from: 13, to: 8, cost: 15 },  // Garment -> 4 Kilo
        // { from: 18, to: 6, cost: 25 }   // Kenteri 2 -> Ayertena
    ]
};