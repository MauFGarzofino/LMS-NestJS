export interface JwtPayload {
	sub: string;
	roles: string[];
	email: string;
	carnet_de_identidad: string;
}
