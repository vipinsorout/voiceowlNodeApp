import mongoose, { Document, Schema } from 'mongoose';

// Define the interface for the User document
interface IAudio extends Document {
  audio: string;
  transcription: string;
  createdAt: Date;
}

// Define the Mongoose schema for the Audio
const AudioSchema: Schema = new Schema({
  audio: { type: String, required: true },
  transcription: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

// Create the Mongoose model
const AudioModel = mongoose.model<IAudio>('Audio', AudioSchema);

/**
 * Connects to the MongoDB database.
 * @param mongoUri The MongoDB connection string.
 */
export const connectToDatabase = async (mongoUri: string): Promise<void> => {
  // Check if we have a connection to the database
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  try {
    await mongoose.connect(mongoUri);
    console.log('Successfully connected to MongoDB');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    throw error;
  }
};

/**
 * Saves a new audio record to the database.
 * @param audioData The data for the new audio record.
 * @returns The saved audio document.
 */
export const saveAudio = async (audioData: { audio: string; transcription: string }): Promise<IAudio> => {
  try {
    const newAudio = new AudioModel(audioData);
    const savedAudio = await newAudio.save();
    console.log('Audio saved successfully:', savedAudio);
    return savedAudio;
  } catch (error) {
    console.error('Error saving audio:', error);
    throw error;
  }
};
