
/**
 * railway_network.ts
 * The server side file for the network API. Alongside the readNetwork method,
 * which is present in all API, it also contains several methods for
 * accessing information regarding the railway network data structure created
 * by readNetwork. These methods are made accessible to clients through express.
 * This file listens on port: 3000.
 * @author Sam Brown, Sarah Lovin
 * @version 9/28/2026
 */

import express, { Request, Response } from "express";
import * as fs from "fs";
import { RailwayNetwork, Route } from "./types";

const app = express();

app.use(express.json());


let railwayNetwork: RailwayNetwork | null = null;

// Creates a URL for readNetwork.
app.get("/readNetwork", (req: Request, res: Response) => {
    const fileName = req.query.fileName;

    if (typeof fileName !== "string") {
        res.status(400).json({ error: "Invalid file name." });
        return;
    }

    const network = readNetwork(fileName);

    if (network) {
        res.json(network);
    } else {
        res.status(404).json({ error: "Invalid query." });
    }
});

// Creates a URL for getNetworkName.
app.get("/getNetworkName", (req: Request, res: Response) => {
    const networkName = getNetworkName();

    if (networkName) {
        res.json(networkName);
    } else {
        res.status(404).json({ error: "No loaded railway network." });
    }
});

// Creates a URL for getRoutes.
app.get("/getRoutes", (req: Request, res: Response) => {
    const routes = getRoutes();

    if (routes) {
        res.json(routes);
    } else {
        res.status(404).json({ error: "No loaded railway network." });
    }
});

// Creates a URL for getRouteNames.
app.get("/getRouteNames", (req: Request, res: Response) => {
    const routeNames = getRouteNames();

    if (routeNames) {
        res.json(routeNames);
    } else {
        res.status(404).json({ error: "No loaded railway network." });
    }
});

// Creates a URL for routeNamesToString.
app.get("/routeNamesToString", (req: Request, res: Response) => {
    const routeNames = routeNamesToString();

    if (routeNames) {
        res.json(routeNames);
    } else {
        res.status(404).json({ error: "No loaded railway network." });
    }
});

// Creates a URL for totalStations.
app.get("/totalStations", (req: Request, res: Response) => {
    const stations = totalStations();

    if (stations !== null) {
        res.json(stations);
    } else {
        res.status(404).json({ error: "No loaded railway network." });
    }
});

// Creates a URL for findLongestRoute.
app.get("/findLongestRoute", (req: Request, res: Response) => {
    const longestRoute = findLongestRoute();

    if (longestRoute) {
        res.json(longestRoute);
    } else {
        res.status(404).json({ error: "No loaded railway network." });
    }
});

// Creates a URL for routeToString, taking a parameter of "route".
app.get("/routeToString/:route", (req: Request, res: Response) => {
    try {
        const route = JSON.parse(String(req.params.route)) as Route;
        const routeString = routeToString(route);

        if (routeString) {
            res.json(routeString);
        } else {
            res.status(404).json({ error: "No route provided for routeToString." });
        }
    } catch {
        res.status(400).json({ error: "Invalid route parameter." });
    }
});

function readNetwork(fileName: string): RailwayNetwork | null {
    try {
        const data = fs.readFileSync(fileName, "utf-8");
        railwayNetwork = JSON.parse(data) as RailwayNetwork;
        return railwayNetwork;
    } catch {
        // Cleared in case a previous network was loaded but this one fails
        railwayNetwork = null;
        return null;
    }
}

/**
 * Returns the name of the stored railway network.
 */
function getNetworkName(): string | null {
    return railwayNetwork !== null ? railwayNetwork.networkName : null;
}

/**
 * Returns the routes within the stored railway network.
 */
function getRoutes(): Route[] | null {
    return railwayNetwork !== null ? railwayNetwork.routes : null;
}

/**
 * Returns the names of the routes within the stored railway network.
 */
function getRouteNames(): string[] | null {
    let result: string[] | null = null;

    if (railwayNetwork !== null) {
        result = [];

        const routes = railwayNetwork.routes;

        for (let i = 0; i < routes.length; i++) {
            result[i] = routes[i].name;
        }
    }

    return result;
}

/**
 * Returns the names of the routes within the stored railway network
 * as a single string.
 */
function routeNamesToString(): string | null {
    const routeNames = getRouteNames();

    return routeNames !== null ? routeNames.join(",\n") : null;
}

/**
 * Returns the number of unique stations in the stored railway network.
 */
function totalStations(): number | null {
    let result: number | null = null;

    if (railwayNetwork !== null) {
        result = 0;

        const present: boolean[] = [];

        for (const route of railwayNetwork.routes) {
            for (const station of route.stops) {
                if (present[station.stationID] === undefined) {
                    result += 1;
                    present[station.stationID] = true;
                }
            }
        }
    }

    return result;
}

/**
 * Finds and returns the route with the greatest total distance.
 */
function findLongestRoute(): Route | null {
    let result: Route | null = null;

    if (railwayNetwork !== null) {
        let longestRoute = 0;

        for (const route of railwayNetwork.routes) {
            let routeLength = 0;

            for (const station of route.stops) {
                routeLength += station.distanceToPrev;
            }

            if (routeLength > longestRoute) {
                result = route;
                longestRoute = routeLength;
            }
        }
    }

    return result;
}

/**
 * Takes a route as a parameter and returns a string representing that route.
 */
function routeToString(route: Route | null): string | null {
    let result: string | null = null;

    if (route !== null) {
        result = "ROUTE:";
        result += route.name + `(${route.color})\nSTATIONS:`;

        let length = 0;

        for (const station of route.stops) {
            length += station.distanceToPrev;

            result += `\n${station.stop} ${station.stationName} ` +
                `${length} miles`;
        }

        result += `\nTotal Route Distance: ${length} miles`;
    }

    return result;
}

app.listen(3000);

export {};
