/**
 * client_network.js
 * The client side file for the network api. Contains the same method 
 * names as the server side (railway_network.js). Each client method calls 
 * their corresponding server method through axios. These client methods 
 * serves as a tester for the server side. So alongside the call to the 
 * server method they also print out the result. The methods of the network 
 * API are mainly focused on accessing data related to the railway data
 * structure api created by the read network method.
 * - readNetwork(fileName): Calls the server's readNetwork passing the
 * fileName as the parameter. This is done to load the railwayNetwork in the 
 * server which is required for the rest of the tests.
 * - getNetworkName(): tests the server's getNetwork name, printing the 
 * response.
 * - getRoutes(): tests the server's getRoutes, printing a statement based on 
 * the properties of the response.
 * - getRouteNames(): tests the server's getRouteNames, printing the 
 * returned array of Strings.
 * - routeNamestoString(): tests the server's routeNamesToString, printing 
 * the returned string to console.
 * - totalStations(): tests the server's totalStations, printing a statement 
 * to console about the total unique stations within the railwayNetwork 
 * with the response being the amount.
 * - findLongestRoute(): tests the server's findLongestRoute, taking the 
 * response and passing it the routeToString and printing the result.
 * - routeToString(route): calls the server's routeToString passing the 
 * route as a parameter, then returns the response.
 * @author Sam Brown, Sarah Lovin
 * @version 9/28/2026
 */

const axios = require("axios");

const URL = "http://localhost:30600";

const fileName = process.argv[2];

/**
 * This main function tests the various API methods of the server through a
 * series of wrapper methods which both serve to call the corresponding 
 * server method and print the result to console.
 */
async function main(){
    console.log("NETWORK Tests");
	const network = await testReadNetwork();
	if (network === null) { return; }
    await getNetworkName();
    await getRoutes();
    await getRouteNames();
    await routeNamesToString();
    await totalStations();
    await findLongestRoute();
}

/**
 * A wrapper function for the call to the server's readNetwork. Catches any 
 * error resulting from that call. If the call is successful it returns 
 * the resulting data of that call.
 * @param {string} fileName A String which is the name of the json file to 
 * create the railway network data structure from.
 * @returns {object} if the server can be reached and returns a response this 
 * function returns the data of that response.
 */
async function readNetwork(fileName){
    try {
        const response =  await axios.get(`${URL}/readNetwork`, {
	params: { fileName: fileName }});
	return response.data;
    } catch (error) {
		console.log("Not able to parse the input file."); 
		return null;
    }
}

/**
 * A wrapper function for the call to the server's readNetwork. Catches any 
 * error resulting from that call. If the call is successful it prints the
 * response to console as a part of Test 1.
 */
async function getNetworkName(){
    try {
        console.log("\n===Network TEST=1=NETWORK=NAME===");
        let response = await axios.get(`${URL}/getNetworkName`);
        console.log(`${response.data}`);
    } catch(error) {
        console.error(error.message);
    }
}

/**
 * A wrapper function for the call to the server's getRoutes. Catches any 
 * error resulting from that call. If the call is successful it prints the
 * length and type of the returned array to console as a part of Test 2.
 */
async function getRoutes(){
    try {
        console.log("\n===Network TEST=2=GETTING=ROUTES=ARRAY===");
        let response = (await axios.get(`${URL}/getRoutes`)).data;
        console.log(`There are ${response.length} objects on this network`);
        console.log(`The type of the routes is ${typeof response}`);
    } catch(error) {
        console.error(error.message);
    }
}

/**
 * A wrapper function for the call to the server's getRoutesName. Catches
 * any error resulting from that call. If the call is succesful it prints the
 * values of the returned string array to console as a part of test 3.
 */
async function getRouteNames(){
    try {
        console.log("\n===Network TEST=3=ROUTES=NAMES===");
        let response = await axios.get(`${URL}/getRouteNames`);
        console.log(response.data);
    } catch(error) {
        console.error(error.message);
    }
}

/**
 * A wrapper function for the call to the server's routeNamesToString. Catches 
 * any error resulting from that call. If the call is successful it prints 
 * the returned string to console as a part of test 4.
 */
async function routeNamesToString(){
    try {
        console.log("\n===Network TEST=4=ROUTES=NAMES=TOSTRING===");
        let response = await axios.get(`${URL}/routeNamesToString`);
        console.log(`${response.data}`);
    } catch(error) {
        console.error(error.message);
    }
}

/**
 * A wrapper function for the call to the server's totalStations. Catches any 
 * error resulting from that call. If the call is successful it prints 
 * a brief statement regarding the number of stations within the server's 
 * stored railway network to console. This is done as a part of test 5.
 */
async function totalStations(){
    try {
        console.log("\n===Network TEST=5=Total_Stations===");
        let response = await axios.get(`${URL}/totalStations`);
        console.log(`There are ${response.data} stations in this network.`);
    } catch(error) {
        console.error(error.message);
    }
}

/**
 * A wrapper function for the call to the server's findLongestRoute. Catches 
 * any error resulting from that call. If the call is successful it calls 
 * the routeToString method to print the returned route to console. This is 
 * done as a part of test 6.
 */
async function findLongestRoute(){
    try {
        console.log("\n===Network TEST=6=FIND=LONGEST=ROUTE===");
        let response = await axios.get(`${URL}/findLongestRoute`);
        response = await routeToString(response.data);
        console.log("Longest route is: " + response.data);
    } catch(error) {
        console.error(error.message);
    }
}

/**
 * A wrapper function for the call to the server's routeToString. Catches
 * any error resulting from that call. The call to server's routeToString 
 * is passed the encoded equivalent of the route that is passed to this method. 
 * If the call is successful it returns the response resulting from that call.
 * @param {Route} route A object representing a route inside of a railway 
 * network.
 * @returns {String} The returned response from the call to the server.
 */
async function routeToString(route){
    let response = null;
    try {
        let routeParam = encodeURI(JSON.stringify(route));
        response = await axios.get(`${URL}/routeToString/${routeParam}`);
    } catch(error) {
        console.error(error.message);
    }
    return response;
}

main();
