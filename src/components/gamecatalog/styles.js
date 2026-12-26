import styled from 'styled-components'
import { Link } from 'react-router-dom'

export const CatalogSection = styled.section`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: 28px ${({ theme }) => theme.layout.gutter};
`

export const SectionTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: ${({ theme }) => theme.spacing.md};
  font-size: clamp(22px, 2.2vw, 34px);
  font-weight: 800;

  &::before {
    content: '';
    flex-shrink: 0;
    width: 9px;
    height: 9px;
    margin-right: 18px;
    transform: translateY(9px);
    background: ${({ theme }) => theme.colors.accent};
    box-shadow:
      9px -9px ${({ theme }) => theme.colors.accent},
      18px -18px ${({ theme }) => theme.colors.accent};
  }

  &::after {
    content: '';
    flex: 1;
    height: 2px;
    background: ${({ theme }) => theme.colors.accent};
  }
`

export const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`

export const EraTabs = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`

export const EraButton = styled.button`
  min-height: 40px;
  padding: 8px 22px;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-weight: 600;

  border: 1px solid ${({ theme, $active }) =>
    $active ? theme.colors.accent : theme.colors.muted};

  color: ${({ theme, $active }) =>
    $active ? theme.colors.accentText : theme.colors.text};

  background: ${({ theme, $active }) =>
    $active ? theme.colors.accent : 'transparent'};

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
  }
`

export const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    width: 100%;
  }
`

export const FilterSelect = styled.select`
  min-height: 40px;
  min-width: 110px;
  max-width: 210px;
  padding: 8px 14px;
  border: 1px solid ${({ theme }) => theme.colors.muted};
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 100%;
    min-width: 0;
    max-width: 100%;

    &:last-child {
      grid-column: 1 / -1;
    }
  }
`

export const SearchForm = styled.form`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  max-width: 750px;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`

export const SearchInput = styled.input`
  flex: 1;
  min-width: 180px;
  min-height: 46px;
  padding: 12px 16px;
  color: ${({ theme }) => theme.colors.text};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.sm};

  &::placeholder {
    color: ${({ theme }) => theme.colors.muted};
  }
`

export const ActionButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid ${({ theme }) => theme.colors.accent};
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.accentText};
  font-weight: 650;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.accentHover};
  }
`

export const GameGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.md};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`

export const Feedback = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 16px;
  min-height: 120px;
  padding: 24px;
  margin-bottom: 16px;
  text-align: center;
  color: ${({ theme }) => theme.colors.muted};
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.radius.md};
`

export const CatalogFooter = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-top: ${({ theme }) => theme.spacing.lg};
`

export const MoreLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.colors.accent};
  font-weight: 600;

  &:hover {
    text-decoration: underline;
  }
`

export const SourceCredit = styled.p`
  margin-top: 16px;
  font-size: 12px;
  text-align: right;
  color: ${({ theme }) => theme.colors.muted};

  a {
    color: ${({ theme }) => theme.colors.accent};
    text-decoration: underline;
  }
`