import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App'
import { RecipeDetailsPage } from './pages/RecipeDetailsPage'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { LoginPage } from './pages/LoginPage'
import { SignupPage } from './pages/SignupPage'
import { ClerkProvider } from '@clerk/clerk-react'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
  { path: 'recipe/:id', element: <RecipeDetailsPage /> },
  { path: 'about', element: <AboutPage /> },
  { path: 'contact', element: <ContactPage /> },
  { path: 'login', element: <LoginPage /> },
  { path: 'signup', element: <SignupPage /> }
    ],
  }
])

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || 'pk_test_bGlrZWQtYmF0LTQ1LmNsZXJrLmFjY291bnRzLmRldiQ'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ClerkProvider publishableKey={clerkPubKey} appearance={{ variables: { colorPrimary: '#f97316', colorBackground: 'white' } }}>
      <RouterProvider router={router} />
    </ClerkProvider>
  </React.StrictMode>,
)
