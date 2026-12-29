import { createBrowserRouter } from 'react-router'
import { ErrorPage } from '@/pages/ErrorPage'
import { FavoritesPage } from '@/pages/FavoritesPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { SearchPage } from '@/pages/SearchPage'
import { Layout } from './Layout'

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { path: '/', element: <SearchPage /> },
          { path: '/favorites', element: <FavoritesPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
])
