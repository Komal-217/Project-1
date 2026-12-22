// Routing Logic (Dijkstra's Algorithm)

/**
 * Calculates the cost of an edge based on user preferences.
 */
function getEdgeWeight(edgeData, avoidCongestion, accessibleRoute) {
    if (accessibleRoute && !edgeData.accessible) {
        return Infinity; // Impassable for accessible route
    }
    
    let multiplier = 1;
    if (avoidCongestion) {
        if (edgeData.congestion === 'medium') multiplier = 1.5;
        if (edgeData.congestion === 'high') multiplier = 2.5;
    }
    
    return edgeData.distance * multiplier;
}

/**
 * Finds the shortest path between a single start and end node.
 */
function findShortestPath(startId, endId, avoidCongestion, accessibleRoute) {
    const distances = {};
    const previous = {};
    const unvisited = new Set(Object.keys(graph));
    
    // Initialize distances
    Object.keys(graph).forEach(node => {
        distances[node] = Infinity;
        previous[node] = null;
    });
    distances[startId] = 0;
    
    while (unvisited.size > 0) {
        // Find unvisited node with minimum distance
        let current = null;
        let minDistance = Infinity;
        for (const node of unvisited) {
            if (distances[node] < minDistance) {
                minDistance = distances[node];
                current = node;
            }
        }
        
        if (current === null || current === endId) break;
        
        unvisited.delete(current);
        
        // Explore neighbors
        for (const neighbor in graph[current]) {
            if (unvisited.has(neighbor)) {
                const edgeData = graph[current][neighbor];
                const weight = getEdgeWeight(edgeData, avoidCongestion, accessibleRoute);
                
                if (weight === Infinity) continue;
                
                const alt = distances[current] + weight;
                if (alt < distances[neighbor]) {
                    distances[neighbor] = alt;
                    previous[neighbor] = current;
                }
            }
        }
    }
    
    // Reconstruct path
    const path = [];
    let curr = endId;
    let totalDistance = 0;
    
    if (previous[curr] !== null || curr === startId) {
        while (curr !== null) {
            path.unshift(curr);
            const prev = previous[curr];
            if (prev) {
                totalDistance += graph[prev][curr].distance;
            }
            curr = prev;
        }
    }
    
    return {
        path: path.length > 1 ? path : [],
        distance: totalDistance
    };
}

/**
 * Plans a route through multiple destinations using Nearest Neighbor approximation.
 */
function calculateRoute(startId, destinationIds, avoidCongestion, accessibleRoute) {
    let currentStart = startId;
    let remainingDestinations = [...destinationIds];
    
    let fullPath = [startId];
    let fullDistance = 0;
    
    while (remainingDestinations.length > 0) {
        let nearestDest = null;
        let minPathResult = null;
        
        for (const dest of remainingDestinations) {
            const result = findShortestPath(currentStart, dest, avoidCongestion, accessibleRoute);
            if (result.path.length > 0) {
                if (!minPathResult || result.distance < minPathResult.distance) {
                    minPathResult = result;
                    nearestDest = dest;
                }
            }
        }
        
        if (!nearestDest) {
            // No path found to any remaining destination
            break;
        }
        
        // Add the path to the full path (excluding the first node to avoid duplicates)
        fullPath = fullPath.concat(minPathResult.path.slice(1));
        fullDistance += minPathResult.distance;
        
        currentStart = nearestDest;
        remainingDestinations = remainingDestinations.filter(d => d !== nearestDest);
    }
    
    // Calculate walking time (average walking speed ~ 1.4 m/s or ~84 m/min)
    const walkingTimeMin = Math.ceil(fullDistance / 84);
    
    return {
        path: fullPath,
        distance: fullDistance,
        time: walkingTimeMin
    };
}
