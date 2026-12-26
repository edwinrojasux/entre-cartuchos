import { render } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { ThemeProvider } from 'styled-components'
import { createAppStore } from '../redux/store'
import theme from '../styles/theme'

export const createWrapper = ({
  route = '/',
  preloadedState,
  store = createAppStore(preloadedState)
} = {}) => {
  function Wrapper({ children }) {
    return (
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <MemoryRouter initialEntries={[route]}>
            {children}
          </MemoryRouter>
        </ThemeProvider>
      </Provider>
    )
  }

  return { wrapper: Wrapper, store }
}

export const renderWithProviders = (component, options = {}) => {
  const { wrapper, store } = createWrapper(options)

  return {
    ...render(component, { wrapper }),
    store
  }
}