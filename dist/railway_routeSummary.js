"use strict";
/**
 * railway_routeSummary.ts
 * The server side file for the routeSummary API. Alongside the readNetwork
 * method, which is present in all API, it also contains methods for printing
 * out a summary for the routes contained within the created railway network
 * data structure created by readNetwork (routeSummary), and for sorting
 * that same data structure based on either the name (sortRoutesByName) or
 * by the length (sortRoutesByLength) of the routes. These methods are
 * made accessible to client through express. This file listens on port: 3001.
 *
 * - readNetwork(fileName): Parses a json indicated by the passed fileName to
 * create a railway network data structure and sets the global
 * 'railwayNetwork' to that created instance.
 *
 * - routeSummary(): creates a summary of the routes contained within the
 * railwayNetwork, each route is represented by it's name, first station,
 * last station, and it's total length.
 *
 * - sortRoutesByName(ascending): Sorts the routes inside the railwayNetwork
 * according to their name and the passed ascending.
 *
 * - addDistances(): Adds a new property to every route called distance,
 * the value of this field is the length of the route in miles.
 *
 * - sortRoutesByLength(ascending): Sorts the routes inside the railwayNetwork
 * according to their length and the passed ascending.
 *
 * @author Sam Brown, Sarah Lovin
 * @version 9/28/2026
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const fs = __importStar(require("fs"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
let railwayNetwork = null;
// Creates a URL for readNetwork.
app.get("/readNetwork", async (req, res) => {
    const fileName = String(req.query.fileName ?? "");
    const network = readNetwork(fileName);
    if (network) {
        res.json(network);
    }
    else {
        res.status(404).json({ error: "Invalid query." });
    }
});
// Creates a URL for routeSummary.
app.get("/routeSummary", async (req, res) => {
    const summary = routeSummary();
    if (summary) {
        res.json(summary);
    }
    else {
        res.status(404).json({ error: "No loaded railway network." });
    }
});
// Creates a URL for sortRoutesByName, taking a parameter of ascending.
app.get("/sortRoutesByName/:ascending", async (req, res) => {
    const order = req.params.ascending;
    sortRoutesByName(order === null ? true : JSON.parse(String(order)));
    res.json();
});
// Creates a URL for addDistances.
app.get("/addDistances", async (req, res) => {
    addDistances();
    res.json();
});
// Creates a URL for sortRoutesByLength, taking a parameter of ascending.
app.get("/sortRoutesByLength/:ascending", async (req, res) => {
    const order = req.params.ascending;
    sortRoutesByLength(order === null ? false : JSON.parse(String(order)));
    res.json();
});
/**
 * readNetwork reads a JSON file and stores the parsed railway network
 * in the global railwayNetwork variable.
 *
 * @param fileName - JSON filename containing railway network.
 * @return railway network object or null if an error occurs.
 */
function readNetwork(fileName) {
    try {
        const data = fs.readFileSync(fileName, "utf-8");
        railwayNetwork = JSON.parse(data);
        return railwayNetwork;
    }
    catch (error) {
        // Cleared in case a previous network was loaded but this one fails
        railwayNetwork = null;
        return null;
    }
}
/**
 * Takes the stored railway network and returns a string containing
 * a summary of its routes.
 *
 * Each route is represented inside the summary with its name,
 * first station, last station, and its length.
 *
 * @return string containing the summary of the stored railway network,
 * or null if no network is loaded.
 */
function routeSummary() {
    let result = null;
    if (railwayNetwork !== null) {
        result = "Routes Summary\n==============";
        const routes = railwayNetwork.routes;
        if (routes.length > 0) {
            if (!Object.hasOwn(routes[0], "distance")) {
                // If a route lacks the distance parameter, then addDistances
                // hasn't been called on the railwayNetwork. Since the distance
                // of each route is displayed in the summary, add that field.
                addDistances();
            }
            for (const route of routes) {
                const stations = route.stops.length;
                result += `\n${route.name}\t- ${route.stops[0].stationName}\t`
                    + `to ${route.stops[stations - 1].stationName}\t- `
                    + `${route.distance} miles`;
            }
        }
    }
    return result;
}
/**
 * Sorts the routes of the stored railway network according to the route's
 * name. The list is sorted in either ascending or descending order
 * according to the passed boolean.
 *
 * @param ascending - true for ascending order, false for descending.
 * Defaults to ascending.
 */
function sortRoutesByName(ascending = true) {
    if (railwayNetwork !== null) {
        if (!ascending) {
            railwayNetwork.routes.sort((a, b) => {
                return (a.name > b.name) ? -1
                    : (a.name < b.name) ? 1 : 0;
            });
        }
        else {
            railwayNetwork.routes.sort((a, b) => {
                return (a.name > b.name) ? 1
                    : (a.name < b.name) ? -1 : 0;
            });
        }
    }
}
/**
 * Iterates through the routes of the stored railway network adding
 * together the distances of each route.
 *
 * The sum is then stored in a new property called distance.
 */
function addDistances() {
    if (railwayNetwork !== null) {
        for (const route of railwayNetwork.routes) {
            let distance = 0;
            for (const station of route.stops) {
                distance += station.distanceToPrev ?? 0;
            }
            route.distance = distance;
        }
    }
}
/**
 * Sorts the routes of the stored railway network according to route
 * distance. The list is sorted in ascending or descending order.
 *
 * @param ascending - true for ascending order, false for descending.
 * Defaults to descending.
 */
function sortRoutesByLength(ascending = false) {
    if (railwayNetwork !== null) {
        const routes = railwayNetwork.routes;
        if (routes.length > 1) {
            if (!Object.hasOwn(routes[0], "distance")) {
                // If a route lacks the distance parameter, addDistances
                // hasn't been called. The distance field is required
                // for sorting, so it is calculated here.
                addDistances();
            }
            if (!ascending) {
                railwayNetwork.routes.sort((a, b) => {
                    return 0 - ((a.distance ?? 0) - (b.distance ?? 0));
                });
            }
            else {
                railwayNetwork.routes.sort((a, b) => {
                    return (a.distance ?? 0) - (b.distance ?? 0);
                });
            }
        }
    }
}
// Listening server port
app.listen(3001);
