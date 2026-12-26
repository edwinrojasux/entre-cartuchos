import styled from 'styled-components'
import { Link } from 'react-router-dom'

export const Card = styled.article`
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  transition: border-color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
  }
`

export const CoverLink = styled(Link)`
  display: block;
  aspect-ratio: 2 / 1;
  overflow: hidden;

  &:focus-visible {
    outline-offset: -4px;
  }
`

export const CoverImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`

export const ImageFallback = styled.div`
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  background: ${({ theme }) => theme.colors.surfaceAlt};
  color: ${({ theme }) => theme.colors.muted};
`

export const CardBody = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: ${({ theme }) => theme.spacing.md};
`

export const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
`

export const TitleLink = styled(Link)`
  min-width: 0;
  font-size: 19px;
  font-weight: 750;
  line-height: 1.25;
  overflow-wrap: anywhere;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`

export const CardMeta = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.muted};
  line-height: 1.4;
`

export const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.accent};
`

export const FavoriteButton = styled.button`
  flex-shrink: 0;
  padding: 4px;
  background: transparent;
  border: none;

  color: ${({ theme, $active }) =>
    $active ? theme.colors.danger : theme.colors.text};

  &:hover {
    color: ${({ theme }) => theme.colors.danger};
  }
`

export const CardActions = styled.div`
  margin-top: auto;
  padding-top: 8px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
`

export const AddButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 36px;
  padding: 7px 12px;
  border: 1px solid ${({ theme }) => theme.colors.accent};
  border-radius: 20px;
  color: ${({ theme }) => theme.colors.accent};
  background: transparent;
  font-size: 13px;

  &:hover {
    color: ${({ theme }) => theme.colors.accentText};
    background: ${({ theme }) => theme.colors.accent};
  }
`

const statusColor = (theme, status) => {
  if (status === 'completed') return theme.colors.success
  if (status === 'playing') return theme.colors.accent

  return theme.colors.muted
}

export const StatusSelect = styled.select`
  min-height: 36px;
  max-width: 100%;
  padding: 7px 12px;
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme, $status }) => statusColor(theme, $status)};
  border: 1px solid ${({ theme, $status }) => statusColor(theme, $status)};
  border-radius: 20px;
  font-size: 13px;
  cursor: pointer;

  option {
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.surfaceAlt};
  }
`

export const RemoveButton = styled.button`
  display: grid;
  place-items: center;
  min-height: 36px;
  padding: 8px;
  background: transparent;
  color: ${({ theme }) => theme.colors.danger};
  border: 1px solid ${({ theme }) => theme.colors.danger};
  border-radius: ${({ theme }) => theme.radius.sm};
`