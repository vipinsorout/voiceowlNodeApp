import { downloadAudioFromLocal, downloadAudioFromS3 } from "../utils/helper";
import { saveAudio } from "../service/DBO";

class AudioController {
  // Add methods for handling audio-related requests
  static async getAudio(req, res) {
    try {
      // Logic to retrieve audio data
      res.status(200).json({ message: 'Audio data retrieved successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to retrieve audio data' });
    }
  }

  static async uploadAudio(req, res) {
    try {
      // Logic to handle audio upload
      res.status(201).json({ message: 'Audio uploaded successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to upload audio' });
    }
  }

  static async transcribeAudio(req, res) {
    try {
      const audioStream = await downloadAudioFromLocal(req.body.audioUrl);
      console.log(audioStream); // For debugging purposes
      // Logic to transcribe audio
      const transcription = audioStream; // Placeholder for actual transcription logic
        const savedAudio = await saveAudio({
            audio: req.body.audioUrl,
            transcription: transcription,
        });
      res.status(200).json({ id: savedAudio._id });
    } catch (error) {
      res.status(500).json({ error: 'Failed to transcribe audio' });
    }
  }
}

export default AudioController;