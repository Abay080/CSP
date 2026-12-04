export default function DirectiveList({ items, onRemove }) {
  if (items.length === 0) return <p className="note">Правил пока нет. Добавьте первое или загрузите безопасный пример.</p>
  return (
    <ul className="rules">
      {items.map((i) => (
        <li key={i.id}>
          <code>{i.directive}</code><code className="src">{i.source}</code>
          <button className="ghost" onClick={() => onRemove(i.id)} aria-label={`Удалить ${i.directive} ${i.source}`}>Удалить</button>
        </li>
      ))}
    </ul>
  )
}
