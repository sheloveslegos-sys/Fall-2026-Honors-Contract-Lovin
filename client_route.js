/**
client_route.js 
@author Sarah Lovin, Sam Brown
@version 3 
Date: 9/28/2026
CS 253 Project 1 
Axios client file containing the calls:
	axios.get(readNetwork) - reads and returns network object. 
	axios.get(getRoute) - finds a specified route and returns it.
	axios.post(routeToString) - converts a route object to a string that can be printed.
	axios.post(routeDistance) - returns the total distance covered by a single route.
	----- OPTIONAL -----
	axios.post(getDistanceBetweenStops) - locate a start and end stop and return the 
										  distance and number of stops between them.
	axios.get(findRoute) - locate a start and end stop on any of the routes, then return the 
						   route that contains the start and stop, as well as the number of 
						   stops and the distance.
And their express endpoints and request handlers.
Uses a global railway_object for all functions
**/
const axios = require("axios");

const URL = "http://localhost:30602";

const fileName = process.argv[2];
const routeName = process.argv[3];
let routeObject = null;

// Constant values for extra credit functions
const startStop = process.argv[4];
const endStop = process.argv[5];


/**
* Axios function for the call to the server's readNetwork. Catches any 
* error resulting from that call. If the call is successful it returns 
* the resulting data of that call.
* @param {string} fileName - string name of .json file containing railway network
* @returns {object} - returns the result of the server call, or null if there was an error.
**/
async function testReadNetwork() {
	try {
		const response =  await axios.get(`${URL}/readNetwork`, {
			params: { fileName: fileName }
		});
		return response.data;
	} catch (error) {
		console.log("Not able to parse the input file."); 
		return null;
	}
}

/**
* TEST 1: Axios function for the call to the server's getRoute. Catches any 
* error resulting from that call. If the call is successful it returns and prints
* the resulting data of that call.
* @returns {object} - returns the result of the server call.
**/
async function testGetRoute() {
	try {
		console.log('===Route TEST=1=GET=ROUTE===');
		const response = await axios.get(`${URL}/getRoute`, {
		params: { routeName: routeName }
		});
		console.log('Found: ' + response.data.name + '\n'); 
		return response.data;
	} catch (error) {
		console.error(error.message); 
	}
}

/**
* TEST 2: Axios function for the call to the server's routeToString. Catches any 
* error resulting from that call. If the call is successful it prints
* the resulting data of that call.
* @param {object} route - recieves the route as defined in the command line and sends it to 
*						  the server.
**/
async function testRouteToString(route) {
	try {
		console.log('===Route TEST=2=ROUTE=TO=STRING===');
		const response = await axios.post(`${URL}/routeToString`, {
			route: route
		});
		console.log(response.data);
	} catch (error) { 
		console.error(error.message); 
	}
}

/**
* TEST 3: Axios function for the call to the server's routeDistance. Catches any 
* error resulting from that call. If the call is successful it prints 
* the resulting data of that call.
* @param {object} route - recieves the route as defined in the command line and sends it to 
*						  the server.
**/
async function testRouteDistance(route) { 
	try {
		console.log('\n===Route TEST=3=ROUTE=DISTANCE===');
		const response = await axios.post(`${URL}/routeDistance`, {
			route: route
		});
		console.log("Distance of Line as calculated: " + response.data);
	} catch (error) { 
		console.error(error.message); 
	}
}

/** FUNCTION IS NOT CALLED DIRECTLY
* TEST X: Axios function for the call to the server's getDistanceBetweenStops. Catches any 
* error resulting from that call. If the call is successful it prints 
* the resulting data of that call.
* @param {object} route - recieves route object.
* @param {string} startStop - string holding the station name to begin counting distance at.
* @param {string} endStop - string holding the station name to end counting distance at.
**/
async function testGetDistanceBetweenStops(route, startStop, endStop) {
	try { 
		const response = await axios.post(`${URL}/getDistanceBetweenStops`, {
			route: route,
			startStop: startStop,
			endStop: endStop
		});
		console.log(response.data);
	} catch (error) { 
		console.error(error.message); 
	}
}

/**
* TEST 4: Axios function for the call to the server's findRoute. Catches any 
* error resulting from that call. Calls getDistanceBetweenRoutes on server side. 
* If the call is successful it prints the resulting data of that call.
**/
async function testFindRoute() {
	try {
		console.log('\n====(OPTIONAL) Route TEST=4=FIND=ROUTE===');
		const response = await axios.get(`${URL}/findRoute`, {
			params: {
				startStop: startStop,
				endStop: endStop
			}
		});
		console.log(response.data);
	} catch(error) { 
		console.error(error.message); 
	}
}

/**
* Main function. Contains direct calls to all test functions containing axios wrappers, 
* and passes parameters as necessary to complete the tests.
**/
async function main() {
	console.log("ROUTE Tests");
	const network = await testReadNetwork();
	if (network === null) { return; }
	const routeObject = await testGetRoute();
	await testRouteToString(routeObject);
	await testRouteDistance(routeObject);
	await testFindRoute();
}
main();
