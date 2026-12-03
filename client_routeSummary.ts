/**
 * client_routeSummary.ts
 * The client side file for the routeSummary api. Contains the same method
 * names as the server side (railway_routeSummary.ts). Each client method
 * calls their corresponding server method through axios. These client methods
 * serve as testers for the server side. Alongside the call to the server
 * method they also print out the result. The methods of the routeSummary API
 * are mainly focused on sorting the routes array inside the railway data
 * structure created by the read network method.
 *
 * - readNetwork(fileName): Calls the server's readNetwork passing the
 *   fileName as the parameter. This is done to load the railwayNetwork
 *   in the server which is required for the rest of the tests.
 * - routeSummary(): Calls routeSummary() in the server and returns the result.
 * - sortRoutesByName(): Tests sortRoutesByName() in the server function,
 *   testing passing both true and false.
 * - addDistances(): Calls addDistances() in the server to give the routes
 *   distances to allow them to be sorted with sortRoutesByLength().
 * - sortRoutesByLength(ascending): Tests sortRoutesByLength() in the server
 *   function, testing passing both true and false.
 *
 * @author Sam Brown, Sarah Lovin
 * @version 9/28/2026
 */

import axios from "axios";
import { RailwayNetwork } from "./types";

const URL = "http://localhost:30601";

const fileName: string | undefined = process.argv[2];

/**
 * This main function tests the various API methods of the server through a
 * series of wrapper methods which both serve to call the corresponding
 * server method and print the result to console.
 */
async function main(): Promise<void> {
    console.log("ROUTE SUMMARY Tests");

    if (fileName === undefined) {
        console.error("Please provide a railway data filename.");
        return;
    }

    const network = await readNetwork(fileName);

    if (network === null) {
        return;
    }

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
 *
 * @param fileName A string which is the name of the JSON file to create
 *                 the railway network data structure from.
 * @returns The response data if successful, or null if an error occurs.
 */
async function readNetwork(fileName: string): Promise<RailwayNetwork | null> {
    try {
        const response = await axios.get<RailwayNetwork>(`${URL}/readNetwork`, {
            params: { fileName: fileName }
        });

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
 *
 * @returns The returned response data from the call to the server.
 */
async function routeSummary(): Promise<string | null> {
    let response: string  | null = null;

    try {
        response = (await axios.get(`${URL}/routeSummary`)).data;
    } catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        } else {
            console.error(error);
        }

        response = null;
    }

    return response;
}

/**
 * A wrapper function for the calls to the server's sortRoutesByName.
 * Catches any error resulting from those calls. It calls sortRoutesByName
 * twice, once passing a boolean of true, the other a boolean of false.
 * After each call it calls the routeSummary method and prints the result.
 * This is done as a part of Test 2 and Test 3.
 */
async function sortRoutesByName(): Promise<void> {
    try {
        console.log("\n===Route Summary TEST=2=SORT=ROUTE=BY=NAME=(ASC)===");
        await axios.get(`${URL}/sortRoutesByName/${true}`);
        console.log(await routeSummary());

        console.log("\n===Route Summary TEST=3=SORT=ROUTE=BY=NAME=(DESC)===");
        await axios.get(`${URL}/sortRoutesByName/${false}`);
        console.log(await routeSummary());
    } catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        } else {
            console.error(error);
        }
    }
}

/**
 * A wrapper function for the call to the server's addDistances.
 * Catches any error resulting from that call. This method is not involved
 * in any test, but it's called as it's required for the server's
 * sortRoutesByLength.
 */
async function addDistances(): Promise<void> {
    try {
        await axios.get(`${URL}/addDistances`);
    } catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        } else {
            console.error(error);
        }
    }
}

/**
 * A wrapper function for the calls to the server's sortRoutesByLength.
 * Catches any error resulting from those calls. It calls
 * sortRoutesByLength twice, once passing a boolean of true, the other
 * passing a boolean of false. After each call it calls the routeSummary
 * method and prints the result. This is done as a part of Test 4 and Test 5.
 */
async function sortRoutesByLength(): Promise<void> {
    try {
        console.log("\n===Route Summary TEST=4=SORT=ROUTE=BY=LENGTH=(ASC)===");
        await axios.get(`${URL}/sortRoutesByLength/${true}`);
        console.log(await routeSummary());

        console.log("\n===Route Summary TEST=5=SORT=ROUTE=BY=LENGTH=(DESC)===");
        await axios.get(`${URL}/sortRoutesByLength/${false}`);
        console.log(await routeSummary());
    } catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        } else {
            console.error(error);
        }
    }
}

main();

export {};