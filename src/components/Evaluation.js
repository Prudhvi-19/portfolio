import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { jigsawResults, metricsUrl } from '../data/projects';

const rows = [
  ['Detected', ({ tp }) => tp],
  ['Missed', ({ fn }) => fn],
  ['False alarms', ({ fp }) => fp],
  ['Recall', ({ tp, fn }) => tp / (tp + fn), true],
  ['Precision', ({ tp, fp }) => tp / (tp + fp), true],
  ['Accuracy', ({ tp, tn, fp, fn }) => (tp + tn) / (tp + tn + fp + fn), true],
];

export default function Evaluation() {
  const [label, setLabel] = useState(jigsawResults[0].label);
  const { baseline, transformer } = jigsawResults.find(
    (item) => item.label === label,
  );
  const count = (n) => n.toLocaleString('en-US');
  return (
    <div className="evaluation">
      <label>
        Jigsaw label
        <select
          value={label}
          onChange={(event) => setLabel(event.target.value)}
        >
          {jigsawResults.map((result) => (
            <option key={result.label}>{result.label}</option>
          ))}
        </select>
      </label>
      <div aria-live="polite" aria-atomic="true">
        <p>
          {count(baseline.tp + baseline.fn)} comments carry the “{label}” label.
        </p>
        <table aria-label={label + ' results on the Jigsaw test set'}>
          <thead>
            <tr>
              <th scope="col">Metric</th>
              <th scope="col">Baseline</th>
              <th scope="col">DistilBERT</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, score, percentage]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                {[baseline, transformer].map((model, i) => {
                  const value = score(model);
                  const percent = (value * 100).toFixed(1) + '%';
                  return (
                    <td key={i}>
                      {percentage ? percent : count(value)}
                      {percentage && (
                        <span className="meter" aria-hidden="true">
                          <i style={{ width: percent }} />
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          DistilBERT caught {count(transformer.tp - baseline.tp)} more positives
          and flagged {count(transformer.fp - baseline.fp)} more false alarms at
          the tested settings.
        </p>
      </div>
      <a href={metricsUrl} className="link">
        Baseline results <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </div>
  );
}
