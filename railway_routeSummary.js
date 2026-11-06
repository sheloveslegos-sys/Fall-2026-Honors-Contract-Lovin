/**
 * railway_routeSummary.js
 * The server side file for the routeSummary API. Alongside the readNetwork 
 * method, which is present in all API, it also contains methods for printing
 * out a summary for the routes contained within the created railway network 
 * data structure created by readNetwork (routeSummary), and for sorting 
 * that same data structure based on either the name (sortRoutesByName) or
 * by the length (sortRoutesByLength) of the routes. These methods are 
 * made accessable to client through express. This file listens on port: 3001.
 * - readNetwork(fileName): Parses a json indicated by the passed fileName to
 * create a railway network data structurand sets the gloval 'railwayNetwork' 
 * to that created instance.
 * - routeSummary(): creates a summary of the routes contained within the 
 * railwayNetwork, each route is represented by it's name, first station, 
 * last station, and it's total length.
 * - sortRoutesByName(ascending): Sorts the routes inside the railwayNetwork 
 * according to their name and the passed ascending. If ascending is true the
 * routes are sorted in ascending order (a->z), if false the routes are sorted 
 * in descending order (z->a).
 * - addDistances(): Adds a new property to every route called distance, the 
 * value of this field is the length of the route in miles.
 * - sortRoutesByLength(ascending): Sorts the routes inside the railwayNetwork 
 * according to their length and the passed ascending. If ascending is true 
 * the routes are sorted in ascending order (1->9), if false the routes are 
 * sorted in descending order (9->1).
 * @author Sam Brown, Sarah Lovin
 * @version 9/28/2026
 */

const express = require("express");
const app = express();

app.use(express.json());

let railwayNetwork = null;

// Creates a url for readNetwork.
app.get('/readNetwork', async (req, res) => {
    network = readNetwork(req.query.fileName);
    if (network){
        res.json(network);
    } else {
        res.status(404).json({error: 'Invalid query.'});
    }
});

// Creates a url for routeSummary.
app.get('/routeSummary', async (req, res) => {
    summary = routeSummary();
    if (summary){
        res.json(summary);
    } else {
        res.status(404).json({error: 'No loaded railway network.'});
    }
});

// Creates a url for sortRoutesByName, taking a parameter of 'ascending'.
app.get('/sortRoutesByName/:ascending', async (req, res) => {
    let order = req.params.ascending;
    sortRoutesByName( (order === null) ? true : JSON.parse(order));
    res.json();
});

// Creates a url for addDistances.
app.get('/addDistances', async (req, res) => {
    addDistances();
    res.json();
});

// Creates a url for sortRoutesByLength, taking a parameter of 'ascending'
app.get('/sortRoutesByLength/:ascending', async (req, res) => {
    let order = req.params.ascending;
    sortRoutesByLength( (order === null) ? false : JSON.parse(order));
    res.json();
});



function readNetwork(fileName){
    try {
        const data = fs.readFileSync(fileName, "utf-8");
	railwayNetwork = JSON.parse(data);
	return railwayNetwork;
    } catch (error) {
        // Cleared in case a previous network was loaded but this one fails
	railwayNetwork = null;
	return null;
    }
}


/**
 * Takes the stored railway network and returns a string containing a summary 
 * of it's routes. Each route is representing inside the summary with it's name, 
 * first station, last station, and it's length.
 * @return {String} A String containing the summary of the store railway 
 * network's routes.
 */
function routeSummary(){
    let result = null;
    if (railwayNetwork !== null){
        result = "Routes Summary\n==============";
        let routes = railwayNetwork.routes;
        if (routes.length > 0){
            if (!Object.hasOwn(routes[0], "distance")){
                // If a route lacks the distance parameter, then addDistances 
                // hasn't been called on the railwayNetwork. As the distance of 
                // each route is displayed in the summary, it's here to get
                // that field for the display.
                addDistances();
            }
            
            for (let route of routes){
                let stations = route.stops.length;
                result += `\n${route.name}\t- ${route.stops[0].stationName}\t`
                        + `to ${route.stops[stations - 1].stationName}\t- `
                        + `${route.distance} miles`;
            }
        }
    }
    
    return result;
}

/**
 * Sorts the routes of the stored railway according to the route's name. The 
 * list is sorted in either ascending or descending order according to the 
 * passed boolean. The sort is accomplished through JavaScript's built in 
 * sorting algorithm
 * @param {boolean} ascending - true if the routes are sorted in ascending 
 * order, false if they are sorted in descending. Defaults to descending.
 */
function sortRoutesByName(ascending = true){
    if (railwayNetwork !== null){
        if (!ascending){
            railwayNetwork.routes.sort((a, b) => 
                { return (a.name > b.name) ? -1 : (a.name < b.name) ? 1 : 0;});
        } else {
            railwayNetwork.routes.sort((a, b) => 
                { return (a.name > b.name) ? 1 : (a.name < b.name) ? -1 : 0;});
        }
    }
}

/**
 * Iterates through the routes of the stored railway network adding together 
 * the distances of each route. This sum is then set in the railway network in 
 * a new property called distance.
 */
function addDistances(){
    if (railwayNetwork !== null){
        for (let route of railwayNetwork.routes){
            let distance = 0;
            for (let station of route.stops){
                distance += station.distanceToPrev;
            }
            route.distance = distance;
        }
    }
}

/**
 * Sorts the routes of the stored railway network according to the route's 
 * distance. The list is sorted in either ascending or descending order 
 * according to the passed boolean. The sort is accomplished through 
 * JavaScript's built in sorting algorithm
 * @param {boolean} ascending true if the routes are sorted in ascending 
 * order, false if they are sorted in descending. Defaults to descending.
 */
function sortRoutesByLength(ascending = false){
    if (railwayNetwork !== null){
        let routes = railwayNetwork.routes;
        if (routes.length > 1){
            if (!Object.hasOwn(routes[0], "distance")){
                // If a route lacks the distance parameter, then addDistances 
                // hasn't been called on the railwayNetwork. As the distance 
                // field is necessary for this sorting it's called here.
                addDistances();
            }
            
            if (!ascending){
            railwayNetwork.routes.sort((a, b) => 
                { return 0 - (a.distance - b.distance); });
            } else {
                railwayNetwork.routes.sort((a, b) => 
                { return (a.distance - b.distance); });
			}
        }
    }
}

app.listen(3001);
