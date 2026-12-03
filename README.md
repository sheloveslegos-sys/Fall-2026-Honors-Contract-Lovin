# CS 352 Project 1 (TEAM 2) - Data Structure for a Railway Network
## VERSION 2: Honors Contract - TypeScript Conversion

Date: 12/2/2026

## Authors: Sarah Lovin, Sam Brown

# PROJECT DESCRIPTION

This project implements a REST API that allows users to load a JSON file containing a railway network and perform a variety of operations on it. The three different parts of the API allow the user to retrieve information about the network,  routes, and  stations.

- The first service is the **Network Service**. This server/client pair returns basic summary information about the network such as its name, routes, stations, and the longest route in that network.
- The second service is the **Route Summary Service**. This server/client pair returns information on the routes within a network and sorts the routes by name or length.
- The third service is the **Route Service**. This server/client pair returns specific information about particular routes, such as the route distance, distance between stops, and whether or not a route contains two particular stops.

These services communicate using Axios and Express through HTTP requests. The servers run in Podman containers while the clients are run individually as needed.

The original JavaScript implementation has been converted to TypeScript. TypeScript source files are compiled into JavaScript files in the `dist/` directory before execution.

## Required Software

- Node.js
- npm
- Podman

## Required Node Packages

- Express
- Axios
- TypeScript
- Node.js type definitions
- Express type definitions

Install the required packages with:

```bash
npm install
```

## Building the Project

Compile the TypeScript files by running:

```bash
npm run build
```

The compiled JavaScript files are placed in the `dist/` directory.

## Pod Setup

1. Start the Podman Machine if necessary.
2. Navigate to the project directory. It contains the TypeScript source files, JSON network files, Containerfiles, and shell scripts.
3. Run the following command in a Linux terminal:

```bash
./create_and_run_containers.sh
```

This script compiles the TypeScript files, builds the three container images, creates the railway API pod, and starts all three services.

The services are available on these host ports:

- Network Service: 30600
- Route Summary Service: 30601
- Route Service: 30602

## Network Service

Run:

```bash
node dist/client_network.js <network-file>
```

Example:

```bash
node dist/client_network.js simpleton.json
```

## Route Summary Service

Run:

```bash
node dist/client_routeSummary.js <network-file>
```

Example:

```bash
node dist/client_routeSummary.js simpleton.json
```

## Route Service

Run:

```bash
node dist/client_route.js <network-file> <route-name> <start-stop> <end-stop>
```

Example:

```bash
node dist/client_route.js simpleton.json Simpleton Betaford Epsilon
```

When route or stop names contain spaces, place the names in quotation marks.

Example:

```bash
node dist/client_route.js notional.json "Cambleton Line" Elton Tyson
```

## Sample Input Files

- `simpleton.json`
- `notional.json`
- `uk.json`
- `smokey.json`
- `in_error.json`

## Stopping the Services

To stop all containers and services, run:

```bash
./delete_containers.sh
```

To restart the containers, run:

```bash
./create_and_run_containers.sh
```

## Known Errors

There are no known errors at the time of submission.
