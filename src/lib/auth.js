import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.MongoDB_URI);
const db = client.db(process.env.MONGO_DB_NAME || "careplus");

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: true,
        defaultValue: "patient",
      },
      specialty: {
        type: "string",
        required: false,
        input: true,
      },
      licenseId: {
        type: "string",
        required: false,
        input: true,
      },
      phone: {
        type: "number",
        default: undefined,
      },
      status: {
        default: "active",
      },
    },
  },
  socialProviders: {
        google: { 
            clientId: process.env.GOOGLE_CLIENT_ID, 
            clientSecret: process.env.GOOGLE_CLIENT_SECRET, 
        }},
  database: mongodbAdapter(db, {
    client,
  }),
});
