// Architecture flow rendered from data: rows of nodes joined by arrows.
// Rows wrap on narrow screens instead of overflowing like fixed-width ASCII art.
// rows: Array<Array<{ n: string, l?: string }>>
export default function FlowDiagram({ rows }) {
  const description = rows.map((row) => row.map((t) => t.n).join(' to ')).join('; ');
  return (
    <div className="flow" role="img" aria-label={`Architecture: ${description}`}>
      {rows.map((row, ri) => (
        <div className="flow-row" key={ri}>
          <span className="flow-index" aria-hidden="true">{ri + 1}</span>
          {row.map((token, ti) => (
            <span className="flow-step" key={ti}>
              <span className="flow-node">{token.n}</span>
              {token.l && <span className="flow-label">{token.l}</span>}
              {ti < row.length - 1 && <span className="flow-arrow" aria-hidden="true" />}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
