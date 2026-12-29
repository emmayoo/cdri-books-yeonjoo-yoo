import { createBrowserRouter } from 'react-router'
import { SearchPage } from '@/pages/SearchPage'

export const router = createBrowserRouter([
  { path: '/', element: <SearchPage /> },
])
