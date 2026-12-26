import styled from 'styled-components'
import { Link } from 'react-router-dom'

const getColor = (theme, status) => {
  if (status === 'completed') return theme.colors.success
  if (status === 'playing') return theme.colors.accent

  return theme.colors.muted
}

export const SummarySection = styled.section`
  min-width: 0;
`

export const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`

export const StatCard = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 155px;
  padding: 16px 10px;
  text-align: center;

  background: ${({ theme, $status }) => `linear-gradient(
    145deg,
    ${getColor(theme, $status)}20,
    ${theme.colors.surface}
  )`};

  border: 1px solid ${({ theme, $status }) =>
    getColor(theme, $status)};

  border-radius: ${({ theme }) => theme.radius.md};
  color: ${({ theme, $status }) => getColor(theme, $status)};
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-3px);
  }
`

export const StatLabel = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 700;
`

export const StatValue = styled.strong`
  font-size: 42px;
  font-weight: 800;
  line-height: 1.1;
  color: ${({ theme }) => theme.colors.text};
`

export const StatCaption = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.text};
`