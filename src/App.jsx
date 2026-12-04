import { useState } from 'react'
import PolicyForm from './components/PolicyForm'
import DirectiveList from './components/DirectiveList'
import PolicyOutput from './components/PolicyOutput'
import AttackList from './components/AttackList'
import { buildPolicy, getWarnings, SECURE_PRESET } from './csp'

export default function App() {
  const [items, setItems] = useState([])
  const addItem = (item) => setItems((prev) => [...prev, item])
  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id))

  return (
    <>
      <header className="top">
        <h1>Конструктор CSP</h1>
        <p>Соберите политику безопасности и сразу посмотрите, какие атаки с чужим кодом браузер заблокирует.</p>
      </header>
      <main>
        <section>
          <h2>1. Правила</h2>
          <PolicyForm items={items} onAdd={addItem} />
          <div className="row">
            <button className="ghost" onClick={() => setItems(SECURE_PRESET)}>Безопасный пример</button>
            <button className="ghost" onClick={() => setItems([])}>Очистить</button>
          </div>
          <DirectiveList items={items} onRemove={removeItem} />
        </section>
        <section>
          <h2>2. Готовая политика</h2>
          <PolicyOutput policy={buildPolicy(items)} warnings={getWarnings(items)} />
          <h2>3. Проверка атаками</h2>
          <AttackList items={items} />
        </section>
      </main>
    </>
  )
}
