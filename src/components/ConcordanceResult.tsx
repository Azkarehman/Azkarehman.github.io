import type { ConcordanceRow } from "@/content/site";

/** Position of a C-index on a 0.5 (chance) to 1.0 (perfect ranking) scale, in percent. */
function pct(value: number) {
  return `${(((value - 0.5) / 0.5) * 100).toFixed(1)}%`;
}

export default function ConcordanceResult({
  rows,
  difference,
  caption,
  credit,
}: {
  rows: ConcordanceRow[];
  difference: string;
  caption: string;
  credit: string;
}) {
  return (
    <figure className="results">
      <table>
        <caption>Concordance for future cardiovascular events</caption>
        <thead>
          <tr>
            <th scope="col">Model</th>
            <th scope="col" className="num">
              C-index
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.model} className={row.highlight ? "is-combined" : undefined}>
              <th scope="row">
                {row.model}
                <span className="bar" aria-hidden="true">
                  <span style={{ width: pct(row.value) }} />
                </span>
                <span className="scale" aria-hidden="true">
                  <span>0.5 (chance)</span>
                  <span>1.0</span>
                </span>
              </th>
              <td className="num">
                <span className="value">{row.value.toFixed(3)}</span>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={2}>{difference}</td>
          </tr>
        </tfoot>
      </table>
      <figcaption>
        {caption}
        <span className="credit">{credit}</span>
      </figcaption>
    </figure>
  );
}
