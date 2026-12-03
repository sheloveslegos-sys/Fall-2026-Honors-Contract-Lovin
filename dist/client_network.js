"use strict";
/**
 * client_network.ts
 * The client side file for the network API. Contains the same method
 * names as the server side (railway_network.ts). Each client method calls
 * their corresponding server method through axios. These client methods
 * serve as testers for the server side. Alongside the call to the server
 * method they print out the result.
 *
 * @author Sam Brown, Sarah Lovin
 * @version 9/28/2026
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const axios_1 = __importDefault(require("axios"));
const URL = "http://localhost:30600";
const fileName = process.argv[2];
/**
 * Main function tests the various API methods of the server through
 * wrapper methods which call the corresponding server method and
 * print the result to console.
 */
async function main() {
    console.log("NETWORK Tests");
    if (fileName === undefined) {
        console.log("Please provide a JSON filename.");
        return;
    }
    const network = await readNetwork(fileName);
    if (network === null) {
        return;
    }
    await getNetworkName();
    await getRoutes();
    await getRouteNames();
    await routeNamesToString();
    await totalStations();
    await findLongestRoute();
}
/**
 * Wrapper for the server's readNetwork method.
 *
 * @param fileName - JSON filename used to create the railway network.
 * @returns The railway network returned by the server, or null on error.
 */
async function readNetwork(fileName) {
    try {
        const response = await axios_1.default.get(`${URL}/readNetwork`, {
            params: { fileName: fileName }
        });
        return response.data;
    }
    catch (error) {
        console.log("Not able to parse the input file.");
        return null;
    }
}
/**
 * Tests the server's getNetworkName method and prints the response.
 */
async function getNetworkName() {
    try {
        console.log("\n===Network TEST=1=NETWORK=NAME===");
        const response = await axios_1.default.get(`${URL}/getNetworkName`);
        console.log(`${response.data}`);
    }
    catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        }
        else {
            console.error(error);
        }
    }
}
/**
 * Tests the server's getRoutes method and prints the length
 * and type of the returned array.
 */
async function getRoutes() {
    try {
        console.log("\n===Network TEST=2=GETTING=ROUTES=ARRAY===");
        const response = await axios_1.default.get(`${URL}/getRoutes`);
        console.log(`There are ${response.data.length} objects on this network`);
        console.log(`The type of the routes is ${typeof response.data}`);
    }
    catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        }
        else {
            console.error(error);
        }
    }
}
/**
 * Tests the server's getRouteNames method and prints the
 * returned route names.
 */
async function getRouteNames() {
    try {
        console.log("\n===Network TEST=3=ROUTES=NAMES===");
        const response = await axios_1.default.get(`${URL}/getRouteNames`);
        console.log(response.data);
    }
    catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        }
        else {
            console.error(error);
        }
    }
}
/**
 * Tests the server's routeNamesToString method and prints
 * the returned string.
 */
async function routeNamesToString() {
    try {
        console.log("\n===Network TEST=4=ROUTES=NAMES=TOSTRING===");
        const response = await axios_1.default.get(`${URL}/routeNamesToString`);
        console.log(`${response.data}`);
    }
    catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        }
        else {
            console.error(error);
        }
    }
}
/**
 * Tests the server's totalStations method and prints
 * the number of stations in the railway network.
 */
async function totalStations() {
    try {
        console.log("\n===Network TEST=5=Total_Stations===");
        const response = await axios_1.default.get(`${URL}/totalStations`);
        console.log(`There are ${response.data} stations in this network.`);
    }
    catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        }
        else {
            console.error(error);
        }
    }
}
/**
 * Tests the server's findLongestRoute method.
 * If successful, passes the returned route to routeToString
 * and prints the result.
 */
async function findLongestRoute() {
    try {
        console.log("\n===Network TEST=6=FIND=LONGEST=ROUTE===");
        const response = await axios_1.default.get(`${URL}/findLongestRoute`);
        const result = await routeToString(response.data);
        console.log("Longest route is: " + result);
    }
    catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        }
        else {
            console.error(error);
        }
    }
}
/**
 * Wrapper for the server's routeToString method.
 *
 * @param route - Route object inside a railway network.
 * @returns String returned by the server, or null if an error occurs.
 */
async function routeToString(route) {
    try {
        const routeParam = encodeURI(JSON.stringify(route));
        const response = await axios_1.default.get(`${URL}/routeToString/${routeParam}`);
        return response.data;
    }
    catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        }
        else {
            console.error(error);
        }
        return null;
    }
}
main();
