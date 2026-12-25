import { useState } from 'react';
import { Check, FileWarning, WifiOff, Search, ArrowRight } from 'lucide-react';
import { actions, cases, nextStep } from '../data/recovery';

function Event({ icon: Icon, warning, children }) {
  return (
    <li>
      <span className={warning ? 'warning' : 'ok'}>
        <Icon aria-hidden="true" size={15} />
      </span>
      {children}
    </li>
  );
}

function Trace({ example }) {
  const { request, receipt, reportFailed, confirmationSaved } = example;
  const [proposal, setProposal] = useState(example.suggestion);
  const decision = nextStep(example);
  const explanations = {
    review:
      'The confirmation belongs to a different request. The original payment is still unresolved.',
    reconcile:
      'The gateway accepted this payment. Retrying could charge the customer twice.',
    report:
      'The payment and its confirmation are complete. Only the reporting step failed.',
  };
  return (
    <div className="trace-output">
      <ol aria-label="Example event log">
        <Event icon={Check}>Sent payment {request}</Event>
        {confirmationSaved ? (
          <Event icon={Check}>Saved confirmation for {request}</Event>
        ) : (
          <Event icon={WifiOff} warning>
            Connection lost before the reply
          </Event>
        )}
        {reportFailed ? (
          <Event icon={FileWarning} warning>
            Report generation failed
          </Event>
        ) : (
          <Event icon={Search} warning={request !== receipt.reference}>
            Gateway confirms {receipt.reference}
          </Event>
        )}
      </ol>
      <div className="static-proposal">
        Proposed action — {actions[proposal]}
      </div>
      <label className="proposal">
        Proposed action
        <select value={proposal} onChange={(e) => setProposal(e.target.value)}>
          {Object.entries(actions).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <div className="verdict" role="status" aria-atomic="true">
        <strong>
          {proposal === decision ? (
            <>
              <Check size={17} aria-hidden="true" />
              Matches the evidence
            </>
          ) : (
            <>
              <ArrowRight size={17} aria-hidden="true" /> {actions[decision]}{' '}
              instead
            </>
          )}
        </strong>
        <p>{explanations[decision]}</p>
      </div>
    </div>
  );
}

export default function PaymentTrace() {
  const [selected, setSelected] = useState(0);
  const example = cases[selected];
  return (
    <div
      className="trace"
      id="example"
      role="group"
      aria-labelledby="trace-title"
    >
      <div>
        <div className="eyebrow">Agent evaluation · Fictional data</div>
        <h3 id="trace-title">What’s safe to retry?</h3>
        <p>
          I test an agent’s proposed action against the records. Choose a
          failure and change the action to see which one the evidence supports.
        </p>
        <div
          className="choices"
          role="group"
          aria-label="Choose a failure scenario"
        >
          {cases.map((item, i) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
      <Trace key={example.request} example={example} />
    </div>
  );
}
