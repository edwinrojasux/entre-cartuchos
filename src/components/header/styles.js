import styled from 'styled-components'
import { Link, NavLink } from 'react-router-dom'

export const HeaderBar = styled.header`
  position: sticky;
  top: 0;
  z-index: 20;
  background: ${({ theme }) => theme.colors.background};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`

export const HeaderInner = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  min-height: 72px;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.layout.gutter};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    gap: ${({ theme }) => theme.spacing.sm};
  }
`

export const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: ${({ theme }) => theme.fonts.retro};
  font-size: clamp(15px, 1.7vw, 24px);
  font-weight: 900;
  letter-spacing: -0.6px;
  white-space: nowrap;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    margin-right: auto;
  }
`

export const CartridgeMark = styled.span`
  position: relative;
  width: 32px;
  height: 24px;
  flex-shrink: 0;
  background: ${({ theme }) => theme.colors.accent};
  border: 2px solid ${({ theme }) => theme.colors.accentHover};
  border-radius: 3px;
  box-shadow: inset 0 -5px 0 ${({ theme }) => theme.colors.orange};

  &::before {
    content: '';
    position: absolute;
    inset: 3px 4px 7px;
    background: ${({ theme }) => theme.colors.background};
    border-radius: 1px;
  }
`

export const Navigation = styled.nav`
  flex: 1;
  align-self: stretch;
  display: flex;
  align-items: stretch;
  justify-content: space-evenly;
  gap: 12px;
  padding: 0 20px;
  border-inline: 1px solid ${({ theme }) => theme.colors.border};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    display: ${({ $open }) => ($open ? 'flex' : 'none')};
    flex-direction: column;
    gap: 4px;
    padding: ${({ theme }) => theme.spacing.md};
    background: ${({ theme }) => theme.colors.surface};
    border: 0;
    box-shadow: 0 12px 20px #00000050;
  }
`

export const NavigationLink = styled(NavLink)`
  position: relative;
  display: flex;
  align-items: center;
  padding: 0 6px;
  white-space: nowrap;
  font-weight: 600;
  font-size: 15px;
  transition: color 0.2s ease;

  &:hover,
  &.active {
    color: ${({ theme }) => theme.colors.accent};
  }

  &.active::after {
    content: '';
    position: absolute;
    bottom: 5px;
    left: 0;
    right: 0;
    height: 3px;
    border-radius: 3px;
    background: ${({ theme }) => theme.colors.accent};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    min-height: 46px;
    padding: 12px 16px;

    &.active {
      background: ${({ theme }) => theme.colors.surfaceAlt};
      border-radius: 6px;
    }

    &.active::after {
      display: none;
    }
  }
`

export const SearchLink = styled(Link)`
  display: grid;
  place-items: center;
  padding: 8px;
  color: ${({ theme }) => theme.colors.text};

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`

export const MenuButton = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border: 0;
  background: transparent;
  color: ${({ theme }) => theme.colors.text};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: flex;
  }
`