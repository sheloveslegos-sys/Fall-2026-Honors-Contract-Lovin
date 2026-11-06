/**
railway_route.js 
@author Sarah Lovin, Sam Brown
@version 3 - 9/28/2026
CS 253 Project 1 
Express server file containing the functions:
	readNetwork - reads and returns network object. 
	getRoute - finds a specified route and returns it.
	routeDistance - returns the total distance covered by a single route.
	routeToString - converts a route object to a string that can be printed.
	----- OPTIONAL -----
	getDistanceBetweenStops - locate a start and end stop and return the distance and number of 
							  stops between them.
	findRoute - locate a start and end stop on any of the routes, then return the route that 
				contains the start and stop, as well as the number of stops and the distance.
And their express endpoints and request handlers.
Uses a global railway_object for all functions
**/

const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.json());

let railway_object = null;


/**
* readNetwork function recieves the file name from the client, parses the data in the JSON obect, 
* and returns the object (or null if there is an error)
* @param {string} fileName - recieves .json filename containing railway network.
* @return railway object or null for error detection.
**/
function readNetwork(fileName) {
	try {
		const data = fs.readFileSync(fileName, "utf-8");
		railway_object = JSON.parse(data);
		return railway_object;
	} catch (error) {
		railway_object = null;	// In case a previous network was loaded but this one fails
		return null;
	}
}

// Express functionality of the readNetwork function (returns the call to readNetwork)
app.get("/readNetwork", (req, res) => {
	const fileName = req.query.fileName;

	const result = readNetwork(fileName);

	res.json(result);
});

/**
* getRoute function recieves the route name from the client, and 
* finds the matching route object before returning it to the client.
* @param { string } routeName - recieves string containing specified route from client
* @return { object } route - returns the route object or null if none matches
**/
function getRoute(routeName) {

	for (let route of railway_object.routes) {
		if (route.name === routeName) {
			return route;
		}
	}
	return null;
}

// Express functionality of the getRoute function (returns the result of a call to getRoute)
app.get("/getRoute", (req, res) => {
	const route = getRoute(req.query.routeName);
	res.json(route);
});

/**
* routeDistance function recieves a route object from the client and finds the sum of all
* distances between stops in order to find the total route distance and return it
* @param {object} route - recieves route as previously found by getRoute. 
* @return {number} distance - returns the total distance of specified route, or 0 if none found.
**/
function routeDistance(route) {
	let distance = 0;

	for (let stop of route.stops) {
		if (stop.distanceToNext !== null) {
			distance += stop.distanceToNext;
		}
	}

	return distance;
}

// Express functionality of routeDistance function (returns the result of a call to routeDistance)
app.post("/routeDistance", (req, res) => {
	const route = req.body.route;

	const distance = routeDistance(route);

	res.json(distance);
});

/**
* routeToString function recieves a route object and converts it to a 
* printable string that is passed back to the client for printing.
* @param {object} route - recieves route as previously defined by getRoute.
* @return {string} result - holds all concatenated strings that make up the final
*						   string result of routeToString.
**/
function routeToString(route) {
	let result = "";

	result += "ROUTE: " + route.name + "\n";
	result += "STATIONS:\n";

	let distance = 0;

	for (let stop of route.stops) {

		result += stop.stop + " " + stop.stationName + " " + distance + " miles\n";

		if (stop.distanceToNext !== null) {
		distance += stop.distanceToNext;
		}
	}

	result += "Total Route Distance: " + distance + " miles";

	return result;
}

// Express framework for the routeToString function (returns the result of routeToString)
app.post("/routeToString", (req, res) => {
	const route = req.body.route;

	const result = routeToString(route);

	res.send(result);
});
	
// - - - - - OPTIONAL CODE - - - - - //

/**
* getDistanceBetweenStops function recieves a route object, the initial stop, and the final stop.
* It then loops through the route's stops until the start is found, then continues to loop through the 
* stops until the end stop is found. It then returns the number of stops and the distance. 
* @param {object} route - recieves route from calling function (findRoute).
* @param {string} startStop - string holding the station name to begin counting distance at.
* @param {string} endStop - string holding the station name to end counting distance at.
* @return {string} - returns a string holding the distance information including start and ends. 
**/
function getDistanceBetweenStops(route, startStop, endStop) {
	let startIndex = -1;
	let endIndex = -1;

	for (let i = 0; i < route.stops.length; i++) {
		if (route.stops[i].stationName === startStop) {
			startIndex = i;
		}
		if (route.stops[i].stationName === endStop) {
			endIndex = i;
		}
	}

	if (startIndex === -1 || endIndex === -1 || startIndex === endIndex) {
		return null;
	}

	let firstIndex = Math.min(startIndex, endIndex);	// Handles bidirectionality
	let lastIndex = Math.max(startIndex, endIndex);
	let distance = 0;
	let numberOfStops = lastIndex - firstIndex;

	for (let i = firstIndex + 1; i <= lastIndex; i++) {
		distance += route.stops[i].distanceToPrev;
	}

	return numberOfStops + " stops and " + distance + " miles";
}

// Express framewoprk for the getDistanceBetweenStops function. Returns the result of the function
app.post("/getDistanceBetweenStops", (req, res) => {
	const route = req.body.route;
	const startStop = req.body.startStop;
	const endStop = req.body.endStop;

	const distance = getDistanceBetweenStops(route, startStop, endStop);

	res.json(distance);
});

/**
* findRoute function recieves the beginning and ending stops and loops through all the different 
* routes and stops within those routes until the start is found. Once the start is found, the 
* end is also found through continued looping. After the end is found, the route name, number 
* stops, and distance are returned.
* @param {string} startStop - recieves a string denoting the name of a station on a route.
* @param {string} endStop - recieves a string denoting the name of a station on a route. 
* @return {string} - returns string containing the route, if found, the start and end stops,
* 					 and the distance. If no route found, return "No direct route from startStop 
*					 to endStop
**/
function findRoute(startStop, endStop) {
	for (let route of railway_object.routes) {
		let hasStart = false;
		let hasEnd = false;

		for (let stop of route.stops) {
			if (stop.stationName === startStop) {
				hasStart = true;
			}
			if (stop.stationName === endStop) {
				hasEnd = true;
			}
		}

		if (hasStart && hasEnd) {
			const distance = getDistanceBetweenStops(
				route, startStop, endStop
			);

			if (distance !== null) {
				return route.name + " " + startStop + " to " + endStop
					+ " " + distance;
			}
		}
	}

	return "No direct route found from " + startStop + " to " + endStop;
}

// Express framework for findRoute. Returns the result of findRoute to the client as a string.
app.get("/findRoute", (req, res) => {
	const startStop = req.query.startStop;
	const endStop = req.query.endStop;
	const result = findRoute(startStop, endStop);
	res.send(result);
});

// Listening server port
app.listen(3002);
