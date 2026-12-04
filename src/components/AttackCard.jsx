export default function AttackCard({ attack, blocked }) {
  return (
    <li className={blocked ? 'attack blocked' : 'attack passed'}>
      <div className="attack-head">
        <strong>{attack.title}</strong>
        <span className="stamp">{blocked ? 'Заблокировано' : 'Пропущено'}</span>
      </div>
      <code className="payload">{attack.payload}</code>
      <p className="note">Проверяет директиву {attack.directive}</p>
    </li>
  )
}
