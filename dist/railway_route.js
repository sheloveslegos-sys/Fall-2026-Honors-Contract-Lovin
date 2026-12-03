"use strict";
/**
railway_route.ts
@author Sarah Lovin, Sam Brown
@version 3 - 9/28/2026
CS 253 Project 1

Express server file containing the functions:
    readNetwork - reads and returns network object.
    getRoute - finds a specified route and returns it.
    routeDistance - returns the total distance covered by a single route.
    routeToString - converts a route object to a string that can be printed.

    ----- OPTIONAL -----

    getDistanceBetweenStops - locate a start and end stop and return
    the distance and number of stops between them.

    findRoute - locate a start and end stop on any of the routes,
    then return the route that contains the start and stop,
    as well as the number of stops and the distance.

Uses a global railway_object for all functions.
**/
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
let railway_object = null;
/**
 * readNetwork function receives the file name from the client,
 * parses the data in the JSON object, and returns the object
 * (or null if there is an error).
 *
 * @param fileName - JSON filename containing railway network.
 * @return railway object or null for error detection.
 */
function readNetwork(fileName) {
    try {
        const data = fs.readFileSync(fileName, "utf-8");
        railway_object = JSON.parse(data);
        return railway_object;
    }
    catch (error) {
        railway_object = null;
        return null;
    }
}
// Express functionality of readNetwork
app.get("/readNetwork", (req, res) => {
    const fileName = String(req.query.fileName ?? "");
    const result = readNetwork(fileName);
    res.json(result);
});
/**
 * getRoute function receives the route name from the client
 * and finds the matching route object before returning it.
 *
 * @param routeName - string containing the specified route.
 * @return route object or null if none matches.
 */
function getRoute(routeName) {
    if (railway_object === null) {
        return null;
    }
    for (const route of railway_object.routes) {
        if (route.name === routeName) {
            return route;
        }
    }
    return null;
}
// Express functionality of getRoute
app.get("/getRoute", (req, res) => {
    const routeName = String(req.query.routeName ?? "");
    const route = getRoute(routeName);
    res.json(route);
});
/**
 * routeDistance receives a route object and finds the sum of all
 * distances between stops in order to find the total route distance.
 *
 * @param route - route object previously found by getRoute.
 * @return total route distance.
 */
function routeDistance(route) {
    let distance = 0;
    for (const stop of route.stops) {
        if (stop.distanceToNext !== null) {
            distance += stop.distanceToNext;
        }
    }
    return distance;
}
// Express functionality of routeDistance
app.post("/routeDistance", (req, res) => {
    const route = req.body.route;
    const distance = routeDistance(route);
    res.json(distance);
});
/**
 * routeToString receives a route object and converts it to a
 * printable string.
 *
 * @param route - route object previously defined by getRoute.
 * @return printable string containing the route information.
 */
function routeToString(route) {
    let result = "";
    result += "ROUTE: " + route.name + "\n";
    result += "STATIONS:\n";
    let distance = 0;
    for (const stop of route.stops) {
        result += stop.stop + " " + stop.stationName
            + " " + distance + " miles\n";
        if (stop.distanceToNext !== null) {
            distance += stop.distanceToNext;
        }
    }
    result += "Total Route Distance: " + distance + " miles";
    return result;
}
// Express functionality of routeToString
app.post("/routeToString", (req, res) => {
    const route = req.body.route;
    const result = routeToString(route);
    res.send(result);
});
// - - - - - OPTIONAL CODE - - - - - //
/**
 * getDistanceBetweenStops receives a route object, the initial stop,
 * and the final stop. It loops through the route's stops until the
 * start and end are found, then returns the number of stops and distance.
 *
 * @param route - route from the calling function.
 * @param startStop - station name to begin counting distance at.
 * @param endStop - station name to end counting distance at.
 * @return distance information, or null if the stops cannot be found.
 */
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
    if (startIndex === -1 ||
        endIndex === -1 ||
        startIndex === endIndex) {
        return null;
    }
    // Handles bidirectionality
    const firstIndex = Math.min(startIndex, endIndex);
    const lastIndex = Math.max(startIndex, endIndex);
    let distance = 0;
    const numberOfStops = lastIndex - firstIndex;
    for (let i = firstIndex + 1; i <= lastIndex; i++) {
        distance += route.stops[i].distanceToPrev;
    }
    return numberOfStops + " stops and " + distance + " miles";
}
// Express functionality of getDistanceBetweenStops
app.post("/getDistanceBetweenStops", (req, res) => {
    const route = req.body.route;
    const startStop = String(req.body.startStop ?? "");
    const endStop = String(req.body.endStop ?? "");
    const distance = getDistanceBetweenStops(route, startStop, endStop);
    res.json(distance);
});
/**
 * findRoute receives the beginning and ending stops and loops through
 * all the routes and stops until it finds a route containing both.
 *
 * @param startStop - beginning station name.
 * @param endStop - ending station name.
 * @return string containing route and distance information,
 * or a message if no route is found.
 */
function findRoute(startStop, endStop) {
    if (railway_object === null) {
        return "No railway network loaded";
    }
    for (const route of railway_object.routes) {
        let hasStart = false;
        let hasEnd = false;
        for (const stop of route.stops) {
            if (stop.stationName === startStop) {
                hasStart = true;
            }
            if (stop.stationName === endStop) {
                hasEnd = true;
            }
        }
        if (hasStart && hasEnd) {
            const distance = getDistanceBetweenStops(route, startStop, endStop);
            if (distance !== null) {
                return route.name + " " + startStop
                    + " to " + endStop + " " + distance;
            }
        }
    }
    return "No direct route found from "
        + startStop + " to " + endStop;
}
// Express functionality of findRoute
app.get("/findRoute", (req, res) => {
    const startStop = String(req.query.startStop ?? "");
    const endStop = String(req.query.endStop ?? "");
    const result = findRoute(startStop, endStop);
    res.send(result);
});
// Listening server port
app.listen(3002);
