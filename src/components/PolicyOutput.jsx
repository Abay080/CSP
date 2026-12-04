export default function PolicyOutput({ policy, warnings }) {
  return (
    <div>
      <pre className="policy">{policy || 'Content-Security-Policy ещё не собрана'}</pre>
      {warnings.map((w) => <p key={w} className="warn">{w}</p>)}
    </div>
  )
}
