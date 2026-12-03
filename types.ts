export interface Station {
	stationID: number;
	stationName: string;
	stop: number;
	distanceToPrev: number;
	distanceToNext: number | null;	// Can be either a number or null
}

export interface Route {
	name: string;
	color: string;
	stops: Station[];
	distance?: number;	// ? indicated optional parameter
}

export interface RailwayNetwork {
	networkName: string;
	routes: Route[];
}