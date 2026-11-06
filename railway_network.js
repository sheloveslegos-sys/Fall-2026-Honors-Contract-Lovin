/**
 * railway_network.js
 * The server side file for the network API. Alongside the readNetwork method, 
 * which is present in all API, it also contains several methods for 
 * accessing information regarding the railway network data structure created 
 * by readNetwork. These methods are made accessable to client through 
 * express. This file listens on port: 3000.
 * - readNetwork(fileName): Parses a json indicated by the passed fileName to
 * create a railway network data structurand sets the gloval 'railwayNetwork' 
 * to that created instance.
 * - getNetworkName(): returns the name field of the railwayNetwork.
 * - getRoutes(): returns a array of route object from the railwayNetwork.
 * - getRouteNames(): returns a array of String, which each string being the 
 * name field of a route object from the railwayNetwork.
 * - routeNamestoString(): returns a single string containing every route's
 * name from the railwayNetwork.
 * - totalStations(): returns a number equal to the amount of unique stations 
 * within the routes fo the railwayNetwork.
 * - findLongestRoute(): returns the route inside the railwayNetwork with the
 * longest distance covered.
 * - routeToString(route): creates and returns a String representing the 
 * passed route object. This String contains the route's name, it's stations 
 * and the distance from that station to the previous in miles, and the total 
 * distance of the route.
 * @author Sam Brown, Sarah Lovin
 * @version 9/28/2026
 */

const express = require("express");
const app = express();

app.use(express.json());

let railwayNetwork = null;

// Creates a url for readNetwork.
app.get('/readNetwork', (req, res) => {
    network = readNetwork(req.query.fileName);
    if (network){
        res.json(network);
    } else {
        res.status(404).json({error: 'Invalid query.'});
    }
});

// Creates a url for getNetworkName.
app.get('/getNetworkName', (req, res) => {
    networkName = getNetworkName();
    if (networkName){
        res.json(networkName);
    } else {
        res.status(404).json({error: 'No loaded railway network.'});
    }
});

// Creates a url for getRoutes.
app.get('/getRoutes', (req, res) => {
    routes = getRoutes();
    if (routes){
        res.json(routes);
    } else {
        res.status(404).json({error: 'No loaded railway network.'});
    }
});

// Creates a url for getRouteNames.
app.get('/getRouteNames', (req, res) => {
    routeNames = getRouteNames();
    if (routeNames){
        res.json(routeNames);
    } else {
        res.status(404).json({error: 'No loaded railway network.'});
    }
});

// Creates a url for routeNamesToString.
app.get('/routeNamesToString', (req, res) => {
    routeNames = routeNamesToString();
    if (routeNames){
        res.json(routeNames);
    } else {
        res.status(404).json({error: 'No loaded railway network.'});
    }
});

// Creates a url for totalStations.
app.get('/totalStations', (req, res) => {
    stations = totalStations();
    if (totalStations){
        res.json(stations);
    } else {
        res.status(404).json({error: 'No loaded railway network.'});
    }
});

// Creates a url for findLongestRoute.
app.get('/findLongestRoute', (req, res) => {
    longestRoute = findLongestRoute();
    if (longestRoute){
        res.json(longestRoute);
    } else {
        res.status(404).json({error: 'No loaded railway network.'});
    }
});

// Creates a url for routeToString, taking a parameter of 'route'.
app.get('/routeToString/:route', (req, res) => {
    routeString = routeToString(JSON.parse(req.params.route));
    if (routeString){
        res.json(routeString);
    } else {
        res.status(404).json({error: 'No route provided for routeToString.'});
    }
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
 * Returns the name of the stored railway network as a String.
 * @return {String} a String representing the name of the stored railway 
 * network.
 */
function getNetworkName(){
    return (railwayNetwork !== null) ? railwayNetwork.networkName : null;
}

/**
 * Returns the routes of within the stored railway network in a Array.
 * @return a Array of the stored railway network's routes.
 */
function getRoutes(){
    return (railwayNetwork !== null) ? railwayNetwork.routes : null;
}

/**
 * Returns the names of the routes within the stored railway network as a 
 * Array of Strings.
 * @return a Array of String each one being the name of a route within the
 * store railway network.
 */
function getRouteNames(){
    let result = null;
    if (railwayNetwork !== null){
        result = [];
        let routes = railwayNetwork.routes;
        for (let i = 0 ; i < routes.length ; i++){ 
            result[i] = routes[i].name;
        }
    }
    return result;
}

/**
 * Returns the names of the routes within the stored railway network as a 
 * single String.
 * @returns {String} A String representing the names of the storied 
 * railway network routes.
 */
function routeNamesToString(){   
    return (railwayNetwork !== null) ? getRouteNames().join(",\n") : null;
}

/**
 * Returns a number equal to the amount of stations contained within the 
 * stored railway network.
 * @returns {Number} A whole integer equaling the amount of stations within
 * the railway network.
 */
function totalStations(){
    let result = null;
    if (railwayNetwork !== null){
        result = 0;
        let present = [];
        for (let route of railwayNetwork.routes){
            for (let station of route.stops){
                if (present[station.stationID] === undefined){
                    result += 1;
                    present[station.stationID] = true;
                }
            }
        }
    }
    return result;
}

/**
 * Iterates through the routes of the stored railway network finding the 
 * route with the largest length. This route is then returned.
 * @return {Route} The route with the largest length within the stored
 * railway network.
 */
function findLongestRoute(){
    let result = null;
    if (railwayNetwork !== null){
        let longestRoute = 0;
        for (let route of railwayNetwork.routes){
            let routeLength = 0;
            for (let station of route.stops){
                routeLength += station.distanceToPrev;
            }
            
            if (routeLength > longestRoute){
                result = route;
                longestRoute = routeLength;
            }
        }
    }
    return result;
}

/**
 * Takes a route as a parameter and returns a String representing that route.
 * Each route is representing by it's name, first station, last station, 
 * and it's length.
 * @param route A Route object to create the returned String from.
 * @return {String} A String representing the
 */
function routeToString(route){
    let result = null;
    if (route !== null){
        result = "ROUTE:";
        result += route.name + `(${route.color})\nSTATIONS:`;
        let length = 0;
        for (let station of route.stops){
            // Adds the station, represented by it's id, then name, then the length
            // from the previous station.
            length += station.distanceToPrev;
            result += `\n${station.stop} ${station.stationName} ` + 
                    `${length} miles`;
        }
        result += `\nTotal Route Distance: ${length} miles`;
    }
    return result;
}

app.listen(3000);
