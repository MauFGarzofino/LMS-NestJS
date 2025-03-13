export const configLoader = () => {
    return {
        mongo: {
            uri: process.env.MONGO_URI,
        },
    };
}