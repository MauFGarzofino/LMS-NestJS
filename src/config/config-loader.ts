export const configLoader = () => {
	return {
		mongo: {
			uri: process.env.MONGO_URI,
		},
		frontend: {
			url: process.env.FRONTEND_URL,
		},
		postgres: {
			host: process.env.DB_HOST,
			port: Number(process.env.DB_PORT),
			user: process.env.DB_USER,
			password: process.env.DB_PASSWORD,
			database: process.env.DB_NAME,
		},
	};
};
