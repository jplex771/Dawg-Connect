import mongoose from "mongoose";

type MongoCache = {
    connection: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
};

const globalWithMongo = globalThis as typeof globalThis & {
    mongooseCache?: MongoCache;
};

const cache = globalWithMongo.mongooseCache ?? {
    connection: null,
    promise: null,
};
globalWithMongo.mongooseCache = cache;

const connectMongoDB = async (): Promise<void> => {
    console.log("Connected to MongoDB");
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        throw new Error("MONGODB_URI is not defined in environment variables.");
    }

    if (cache.connection) return;

    if (!cache.promise) {
        cache.promise = mongoose.connect(uri, {
            // Do not leave the browser waiting indefinitely when the database is
            // stopped, unreachable, or the connection string is invalid.
            serverSelectionTimeoutMS: 5000,
        });
    }

    try {
        cache.connection = await cache.promise;
    } catch (error) {
        cache.promise = null;
        console.error("Error connecting to MongoDB", (error as Error).message);
        throw error;
    }
};

export default connectMongoDB;
