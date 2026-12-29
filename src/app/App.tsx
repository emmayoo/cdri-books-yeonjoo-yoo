import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router/dom'
import { useDocumentSettings } from '@/features/settings/useDocumentSettings'
import { LanguageContext } from '@/i18n/LanguageContext'
import { queryClient } from './queryClient'
import { router } from './router'

export function App() {
  const { language } = useDocumentSettings()

  return (
    <LanguageContext value={language}>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </LanguageContext>
  )
}
