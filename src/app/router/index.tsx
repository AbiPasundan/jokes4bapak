import { createBrowserRouter } from 'react-router-dom'
import { Home } from '@/pages/Home'
import { Trending } from '@/pages/Trending'
import { Categories } from '@/pages/Categories'
import { CategoryDetail } from '@/pages/CategoryDetail'
import { Favorites } from '@/pages/Favorites'
import { NotFound } from '@/pages/NotFound'
import { ROUTES } from '@/constants'
import { AppLayout } from '@/components/layout/AppLayout'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: ROUTES.HOME,
        element: <Home />,
      },
      {
        path: ROUTES.TRENDING,
        element: <Trending />,
      },
      {
        path: ROUTES.CATEGORIES,
        element: <Categories />,
      },
      {
        path: ROUTES.CATEGORY_DETAIL,
        element: <CategoryDetail />,
      },
      {
        path: ROUTES.FAVORITES,
        element: <Favorites />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
])
