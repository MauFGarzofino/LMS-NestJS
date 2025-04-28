export const configLoader = () => {
	return {
		mongo: {
			uri: process.env.MONGO_URI,
		},
		frontend: {
			url: process.env.FRONTEND_URL,
		},
	};
};
