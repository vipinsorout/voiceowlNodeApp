import AudioController from '../controller/AudioController';
import { downloadAudioFromLocal } from '../utils/helper';
import { saveAudio } from '../service/DBO';

// Mock the helper and DBO modules
jest.mock('../utils/helper', () => ({
  downloadAudioFromLocal: jest.fn(),
}));

jest.mock('../service/DBO', () => ({
  saveAudio: jest.fn(),
}));

describe('AudioController', () => {
  describe('transcribeAudio', () => {
    it('should transcribe audio, save it, and return the id', async () => {
      const mockReq = {
        body: {
          audioUrl: 'some/test/url.mp3',
        },
      };
      const mockRes = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };
      const mockStream = 'fake-audio-stream';
      const mockSavedAudio = { _id: 'mock-audio-id', audio: 'some/test/url.mp3', transcription: 'fake-audio-stream' };

      // Setup mock implementations
      (downloadAudioFromLocal as jest.Mock).mockResolvedValue(mockStream);
      (saveAudio as jest.Mock).mockResolvedValue(mockSavedAudio);

      await AudioController.transcribeAudio(mockReq, mockRes);

      // Assertions
      expect(downloadAudioFromLocal).toHaveBeenCalledWith('some/test/url.mp3');
      expect(saveAudio).toHaveBeenCalledWith({
        audio: 'some/test/url.mp3',
        transcription: mockStream,
      });
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({ id: 'mock-audio-id' });
    });

    it('should return a 500 error if transcription fails', async () => {
        const mockReq = {
          body: {
            audioUrl: 'some/test/url.mp3',
          },
        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
        };
        const mockError = new Error('Transcription failed');
  
        // Setup mock implementation to throw an error
        (downloadAudioFromLocal as jest.Mock).mockRejectedValue(mockError);
  
        await AudioController.transcribeAudio(mockReq, mockRes);
  
        // Assertions
        expect(mockRes.status).toHaveBeenCalledWith(500);
        expect(mockRes.json).toHaveBeenCalledWith({ error: 'Failed to transcribe audio' });
      });
  });
});
