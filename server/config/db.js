import mongoose from "mongoose";

export const connectDb = async () => {
  const mongoUri = process.env.MONGODB_URI?.trim();

  if (!mongoUri) {
    throw new Error(
      "MONGODB_URI порожній. Відкрийте файл .env у корені проєкту та вставте рядок підключення MongoDB."
    );
  }

  await mongoose.connect(mongoUri);
  console.log("MongoDB connected");
};
