import { PageIntro } from '../../components/sections';
import { pageMeta } from '../../lib/page-meta';
export const metadata = pageMeta(
  'Privacy',
  'How the portfolio handles browser preferences, assistant questions and contact requests.',
  '/privacy',
);
export default function Privacy() {
  return (
    <div className="wrap route-body">
      <PageIntro
        label="Site information"
        title="Privacy"
        description="How this portfolio handles your information."
      />
      <div className="panel prose">
        <h2>Browser storage</h2>
        <p>
          Theme, motion settings, recent commands and assistant history are stored in your browser. Use
          Clear in the assistant to remove your conversation from this device.
        </p>
        <h2>Contact</h2>
        <p>
          The contact service forwards submitted details to Faizan through the configured email provider.
          Send only information you intend to share with him.
        </p>
        <h2>Assistant</h2>
        <p>
          If Gemini is configured, your current question and relevant public profile excerpts are sent to
          Google to generate a reply. The local FAQ uses the same public profile content without a model
          provider.
        </p>
        <h2>AI Lab</h2>
        <p>
          The simulations run in your browser and do not request camera access. The speech demo sends a
          fixed public sample to the device’s speech synthesis API. Analytics Studio generates sample
          records locally. The expense and REST sandboxes keep sample changes in memory. Website
          analytics is off by default.
        </p>
      </div>
    </div>
  );
}
