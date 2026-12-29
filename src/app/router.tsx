import { createBrowserRouter } from 'react-router'
import { FavoritesPage } from '@/pages/FavoritesPage'
import { SearchPage } from '@/pages/SearchPage'
import { Layout } from './Layout'

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <SearchPage /> },
      { path: '/favorites', element: <FavoritesPage /> },
    ],
  },
])
