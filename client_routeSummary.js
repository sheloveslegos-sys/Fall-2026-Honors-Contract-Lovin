/**
 * client_routeSummary.js
 * The client side file for the routeSummary api. Contains the same method 
 * names as the server side (railway_routeSummary.js). Each client method 
 * calls their corresponding server method through axios. These client methods 
 * serves as a tester for the server side. So alongside the call to the 
 * server method they also print out the result. The methods of the 
 * routeSummary API are mainly focused on sorting the routes array inside the
 * railway data structure created by the read network method.
 * - readNetwork(fileName): Calls the server's readNetwork passing the
 * fileName as the parameter. This is done to load the railwayNetwork in the 
 * server which is required for the rest of the tests.
 * - routeSummary(): Calls routeSummary() in the server and returns the 
 * result.
 * - sortRoutesByName(): Tests the sortRoutesByName() function in the server
 * function, testing passing both true and false. 
 * - addDistances(): Calls addDistances() in the server to give the routes
 * distances to allow for them to be sorted with sortRoutesByLength().
 * - sortRoutesByLength(ascending): Tests the sortRoutesbyLength() function in 
 * the server function, testing passing both true and false.
 * @author Sam Brown, Sarah Lovin
 * @version 9/28/2026
 */

const axios = require("axios");

const URL = "http://localhost:30601";

const fileName = process.argv[2];

/**
 * This main function tests the various API methods of the server through a
 * series of wrapper methods which both serve to call the corresponding 
 * server method and print the result to console.
 */
async function main(){
    console.log("ROUTE SUMMARY Tests");
	const network = await testReadNetwork();
	if (network === null) { return; }
    console.log("\n===Route Summary TEST=1=ROUTE=SUMMARY===");
    console.log(await routeSummary());
    await sortRoutesByName();
    await addDistances();
    await sortRoutesByLength();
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
        const response = await axios.get(`${URL}/readNetwork`, {
	params: { fileName: fileName }});
	return response.data;
    } catch (error) {
		console.log("Not able to parse the input file."); 
		return null;
    }
}

/**
 * A wrapper function for the call to the server's routeSummary. Catches
 * any error resulting from that call. If the call is successful it returns 
 * the response's data resulting from that call.
 * @returns {String} The returned responses data from the call to the server.
 */
async function routeSummary(){
    let response = null;
    try{
        response = (await axios.get(`${URL}/routeSummary`)).data;
    } catch (error) {
        response = null;
        console.error(error.message);
    }
    return response;
}

/**
 * A wrapper function for the calls to the server's sortRoutesByName. Catches 
 * any error resulting from those calls. It calls sortRoutesByName twice, once 
 * passing a boolean of true, the other a boolean of false. After each call it
 * calls the routeSummary method and prints the result. This is done as a part 
 * of Test 2 and Test 3.
 */
async function sortRoutesByName(){
    try {
        console.log("\n===Route Summary TEST=2=SORT=ROUTE=BY=NAME=(ASC)===");
        await axios.get(`${URL}/sortRoutesByName/${true}`);
        console.log( await routeSummary());
        console.log("\n===Route Summary TEST=3=SORT=ROUTE=BY=NAME=(DESC)===");
        await axios.get(`${URL}/sortRoutesByName/${false}`);
        console.log( await routeSummary());
    } catch (error) {
        console.error(error.message);
    }
}

/**
 * A wrapper function for the call to the server's addDistances. Catches any 
 * error resulting from that call. This method is not involved in any test, 
 * but it's called as it's required for the server's sortRoutesByLength.
 */
async function addDistances(){
    try {
        await axios.get(`${URL}/addDistances`);
    } catch (error) {
        console.error(error.message);
    }
}

/**
 * A wrapper function for the calls to the server's sortRoutesByLength. Catches 
 * any error resulting from those calls. It calls sortRoutesByLength twice, 
 * once passing a boolean of true, the other a boolean of false. After each 
 * call it calls the routeSummary method and prints the result. This is done 
 * as a part of Test 4 and Test 5.
 */
async function sortRoutesByLength(){
    try {
        console.log("\n===Route Summary TEST=4=SORT=ROUTE=BY=LENGTH=(ASC)===");
        await axios.get(`${URL}/sortRoutesByLength/${true}`);
        console.log( await routeSummary());
        console.log("\n===Route Summary TEST=5=SORT=ROUTE=BY=LENGTH=(DESC)===");
        await axios.get(`${URL}/sortRoutesByLength/${false}`);
        console.log( await routeSummary());
    } catch (error) {
        console.error(error.message);
    }
}

main();
