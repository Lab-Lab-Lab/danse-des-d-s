import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Trans, useTranslation } from 'react-i18next';
import './i18n';
import i18n from './i18n';

function App() {
  const { t } = useTranslation();
  const [count, setCount] = useState(0);
  const [lang, setLang] = useState(i18n.language);
  
  function changeLanguage(l:string) {
    i18n.changeLanguage(l);
    setLang(l)
  }

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt={t('Vite Logo')} />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt={t('React Logo')} />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          {t('count')} {count}
        </button>
        <p>
          <Trans i18nKey={'edit'}>
            Edit <code>src/App.tsx</code> and save to test HMR
          </Trans>
        </p>
      </div>
      <p className="read-the-docs">
        {t('clickmore')}
      </p>

      <select value={lang} onChange={({target:{value}})=> changeLanguage(value)}>
        {
          Object.keys(i18n.services.resourceStore.data).map(lang => <option value={lang}>{lang}</option>)
        }
      </select>
    </>
  )
}

export default App
