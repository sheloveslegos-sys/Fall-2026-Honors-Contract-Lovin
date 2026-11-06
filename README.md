CS 352 Project 1 (TEAM 2) - Data Structure for a Railway Network
Date: 9/28/2026
 ## Authors: Sarah Lovin, Sam Brown

# PROJECT DESCRIPTION #
  This project implements a REST API that allows users to load a JSON file containing a railway network and perform a variety of operations on it. The three different parts of the API allow the user to retrieve information about the network itself, the routes, and the stations on those routes. 
  - The first service is the *Network Service*. This server/client pair returns basic summary information about the network such as its name, routes, stations, and the longest route in that network.
  - The second service is the *Route Summary Service*. This server/client pair returns information on the routes within a network and sorts the routes by name or length.
  - The third service is the *Route Service*. This server/client pair returns specific information about particular routes, such as the route distance, distance between stops, and whether or not a route contains two particular stops.
    
    These services communicate using Axios and Express through HTTP requests. The servers run in Podman containers while the clients are run individually as needed. 

## Required Software:
> Node.js
> npm
> Podman

## Required Node packages: 
> Express
> Axios

- Install these packages with:
  npm install

# Pod Setup: 
  - Start Podman Machine
  - Navigate to project directory (holds client_network.js, client_route.js, client_routeSummary.js, railway_route.js, railway_network.js, railway_routeSummary.js, all .json network files, .containerignore, containerFile.network, delete_containers.sh, and create_and_run_containers.sh)
  - Run "./create_and_run_containers.sh" in Linux terminal to build the containers and start the railway API pod
  - The services are now available on these ports:
    * Network Service: 30600
    * Route Summary Service: 30601
    * Route Service: 30602
      
# Network Service: 
  - Run "node client_network.js <network-file>"
  - Example: "node client_network.js simpleton.json"

# Route Summary Service:
  - Run "node client_routeSummary.js <network-file>"
  - Example: "node client_routeSummary.js simpleton.json"

# Route Service: 
  - Run "node client_route.js <network-file> <route-name> <start-stop> <end-stop>"
  - Example: "node client_network.js simpleton.json Simpleton Betaford Epsilon"
  - When the route and stop names contain spaces, they should be placed in ""
  - Example: "node client_route.js notional.json "Cambleton Line" Elton Bury"

# Sample input files:
- `simpleton.json'
- `notional.json'
- `uk.json'
- 'smokey.json`
- 'in_error.json'

# Stopping the services:
To stop all containers and servers, run "./delete_containers.sh"
  - If you want to restart the containers, just run  "./create_and_run_containers.sh" again

## Known Errors:
There are no known errors at the time of submission. 


