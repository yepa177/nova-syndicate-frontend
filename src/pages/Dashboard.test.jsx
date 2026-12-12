import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import Dashboard from './Dashboard'

vi.mock('@react-keycloak/web', () => ({
  useKeycloak: () => ({
    keycloak: { authenticated: true, token: 'fake-token' },
    initialized: true,
  }),
}))

describe('Dashboard', () => {
  it('affiche le chargement au démarrage', () => {
    render(<Dashboard />)
    expect(screen.getByText(/Chargement/i)).toBeInTheDocument()
  })
})