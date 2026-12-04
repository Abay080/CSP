import { useEffect, useState } from 'react'
import AttackCard from './AttackCard'
import { isBlocked } from '../csp'

export default function AttackList({ items }) {
  const [attacks, setAttacks] = useState([])
  const [status, setStatus] = useState('loading')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false
    setStatus('loading')
    fetch(`${import.meta.env.BASE_URL}attacks.json`)
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json() })
      .then((data) => { if (!ignore) { setAttacks(data); setStatus(data.length ? 'ok' : 'empty') } })
      .catch(() => { if (!ignore) setStatus('error') })
    return () => { ignore = true }
  }, [attempt])

  if (status === 'loading') return <p className="note">Загружаем сценарии атак…</p>
  if (status === 'error') return (
    <div className="note"><p>Не удалось загрузить сценарии атак. Проверьте соединение и повторите.</p>
      <button onClick={() => setAttempt((a) => a + 1)}>Повторить</button></div>
  )
  if (status === 'empty') return <p className="note">Сценариев атак пока нет.</p>

  const blocked = attacks.filter((a) => isBlocked(a, items)).length
  return (
    <>
      <p className="score">Заблокировано {blocked} из {attacks.length}</p>
      <ul className="attacks">{attacks.map((a) => <AttackCard key={a.id} attack={a} blocked={isBlocked(a, items)} />)}</ul>
    </>
  )
}
