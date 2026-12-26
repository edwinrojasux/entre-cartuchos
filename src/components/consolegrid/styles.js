import styled from 'styled-components'
import { Link } from 'react-router-dom'
import consoleImage from '../../assets/console-generations.webp'

export const GenerationSection = styled.section`
  min-width: 0;
`

export const GenerationGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`

export const GenerationCard = styled(Link)`
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.surface};

  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    transform: translateY(-3px);
  }
`

export const GenerationImage = styled.div`
  width: 100%;
  aspect-ratio: 3 / 2;
  background-image: url(${consoleImage});
  background-size: 200% 200%;
  background-position: ${({ $position }) => $position};
  background-repeat: no-repeat;
`

export const GenerationInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  text-align: center;
`

export const GenerationTitle = styled.h3`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: clamp(13px, 1.3vw, 20px);
  font-weight: 750;

  svg {
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.accent};
  }
`

export const GenerationDescription = styled.p`
  color: ${({ theme }) => theme.colors.muted};
  font-size: 14px;
  line-height: 1.5;
`