import express from 'express';
import { protect } from '../middlewares/authMiddleware';
import {
  getChallenges,
  createChallenge,
  getChallengeDetails,
  submitCheckIn,
  restoreStreak,
  inviteMember,
  acceptInvite
} from '../controllers/tradingChallengeController';

const router = express.Router();

// Public route for accepting invites (no auth needed — user may not be logged in yet)
router.post('/accept-invite', acceptInvite);

router.use(protect);

router.get('/', getChallenges);
router.post('/', createChallenge);
router.get('/:id', getChallengeDetails);
router.post('/:id/checkin', submitCheckIn);
router.post('/:id/restore-streak', restoreStreak);
router.post('/:id/invite', inviteMember);

export default router;
