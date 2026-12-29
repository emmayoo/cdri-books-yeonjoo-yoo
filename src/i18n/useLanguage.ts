import { useContext } from 'react'
import { en } from './en'
import { ko } from './ko'
import { LanguageContext } from './LanguageContext'

const MESSAGES = { ko, en }

export function useLanguage() {
  const language = useContext(LanguageContext)

  return { language, messages: MESSAGES[language] }
}
