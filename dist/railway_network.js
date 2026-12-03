"use strict";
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
app.get("/readNetwork", (req, res) => {
    const fileName = req.query.fileName;
    if (typeof fileName !== "string") {
        res.status(400).json({ error: "Invalid file name." });
        return;
    }
    const network = readNetwork(fileName);
    if (network) {
        res.json(network);
    }
    else {
        res.status(404).json({ error: "Invalid query." });
    }
});
// Creates a URL for getNetworkName.
app.get("/getNetworkName", (req, res) => {
    const networkName = getNetworkName();
    if (networkName) {
        res.json(networkName);
    }
    else {
        res.status(404).json({ error: "No loaded railway network." });
    }
});
// Creates a URL for getRoutes.
app.get("/getRoutes", (req, res) => {
    const routes = getRoutes();
    if (routes) {
        res.json(routes);
    }
    else {
        res.status(404).json({ error: "No loaded railway network." });
    }
});
// Creates a URL for getRouteNames.
app.get("/getRouteNames", (req, res) => {
    const routeNames = getRouteNames();
    if (routeNames) {
        res.json(routeNames);
    }
    else {
        res.status(404).json({ error: "No loaded railway network." });
    }
});
// Creates a URL for routeNamesToString.
app.get("/routeNamesToString", (req, res) => {
    const routeNames = routeNamesToString();
    if (routeNames) {
        res.json(routeNames);
    }
    else {
        res.status(404).json({ error: "No loaded railway network." });
    }
});
// Creates a URL for totalStations.
app.get("/totalStations", (req, res) => {
    const stations = totalStations();
    if (stations !== null) {
        res.json(stations);
    }
    else {
        res.status(404).json({ error: "No loaded railway network." });
    }
});
// Creates a URL for findLongestRoute.
app.get("/findLongestRoute", (req, res) => {
    const longestRoute = findLongestRoute();
    if (longestRoute) {
        res.json(longestRoute);
    }
    else {
        res.status(404).json({ error: "No loaded railway network." });
    }
});
// Creates a URL for routeToString, taking a parameter of "route".
app.get("/routeToString/:route", (req, res) => {
    try {
        const route = JSON.parse(String(req.params.route));
        const routeString = routeToString(route);
        if (routeString) {
            res.json(routeString);
        }
        else {
            res.status(404).json({ error: "No route provided for routeToString." });
        }
    }
    catch {
        res.status(400).json({ error: "Invalid route parameter." });
    }
});
function readNetwork(fileName) {
    try {
        const data = fs.readFileSync(fileName, "utf-8");
        railwayNetwork = JSON.parse(data);
        return railwayNetwork;
    }
    catch {
        // Cleared in case a previous network was loaded but this one fails
        railwayNetwork = null;
        return null;
    }
}
/**
 * Returns the name of the stored railway network.
 */
function getNetworkName() {
    return railwayNetwork !== null ? railwayNetwork.networkName : null;
}
/**
 * Returns the routes within the stored railway network.
 */
function getRoutes() {
    return railwayNetwork !== null ? railwayNetwork.routes : null;
}
/**
 * Returns the names of the routes within the stored railway network.
 */
function getRouteNames() {
    let result = null;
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
function routeNamesToString() {
    const routeNames = getRouteNames();
    return routeNames !== null ? routeNames.join(",\n") : null;
}
/**
 * Returns the number of unique stations in the stored railway network.
 */
function totalStations() {
    let result = null;
    if (railwayNetwork !== null) {
        result = 0;
        const present = [];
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
function findLongestRoute() {
    let result = null;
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
function routeToString(route) {
    let result = null;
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
