import { Router } from "express";
export const router = Router();
import AudioController from "../controller/AudioController";

router.get('/', (req, res) => {
  res.send('Default Route');
});
router.get('/health', (req, res) => {
  res.status(200).send('OK');
});

router.post('/transcription', (req, res) => {
  AudioController.transcribeAudio(req, res);
});