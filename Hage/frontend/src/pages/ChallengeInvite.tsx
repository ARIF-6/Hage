import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Trophy, CheckCircle2, XCircle, Loader2, Users } from 'lucide-react';
import { challengeService } from '../services/challengeService';
import { Button } from '../components/ui/Button';

export default function ChallengeInvite() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const token = params.get('token') || '';
  const challengeId = params.get('challengeId') || '';

  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');
  const [challengeName, setChallengeName] = useState('');
  const [groupName, setGroupName] = useState('');

  useEffect(() => {
    if (!token || !challengeId) {
      setStatus('error');
      setMessage('Invalid or missing invitation link.');
      return;
    }

    challengeService.acceptInvite(token, challengeId)
      .then((res) => {
        setStatus('success');
        setMessage(res.message);
        setChallengeName(res.challengeName || '');
        setGroupName(res.groupName || '');
      })
      .catch((err) => {
        setStatus('error');
        setMessage(err.response?.data?.message || 'Failed to accept the invitation. The link may be invalid or expired.');
      });
  }, [token, challengeId]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0E131F] flex items-center justify-center p-4">
      <div className="bg-white dark:bg-[#111722] border border-gray-200 dark:border-[#1E293B] rounded-2xl w-full max-w-md p-8 text-center space-y-6 shadow-xl">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-2">
          <Trophy className="w-7 h-7 text-[#6355F6]" />
          <span className="text-xl font-black text-gray-900 dark:text-white tracking-tight">HAGE</span>
        </div>

        {status === 'loading' && (
          <div className="space-y-4">
            <Loader2 className="w-12 h-12 mx-auto text-[#6355F6] animate-spin" />
            <p className="text-sm text-slate-500 dark:text-slate-400">Verifying your invitation...</p>
          </div>
        )}

        {status === 'success' && (
          <div className="space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/10 flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9 text-emerald-500" />
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">You're In! 🎉</h2>
              {challengeName && (
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  You've joined <strong className="text-[#6355F6]">{challengeName}</strong>
                </p>
              )}
              {groupName && (
                <div className="inline-flex items-center gap-1.5 mt-1 px-3 py-1 rounded-full bg-[#6355F6]/10 text-[#6355F6] text-xs font-semibold border border-[#6355F6]/20">
                  <Users className="w-3.5 h-3.5" /> {groupName}
                </div>
              )}
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">{message}</p>
            </div>
            <Button
              onClick={() => navigate('/dashboard/challenge')}
              className="w-full bg-[#6355F6] hover:bg-[#5244E3] text-white font-semibold"
            >
              Go to Challenge Dashboard
            </Button>
          </div>
        )}

        {status === 'error' && (
          <div className="space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-rose-500/10 flex items-center justify-center">
              <XCircle className="w-9 h-9 text-rose-500" />
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Invalid Invitation</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{message}</p>
            </div>
            <Button
              onClick={() => navigate('/')}
              variant="outline"
              className="w-full"
            >
              Go to Home
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
