import styled from 'styled-components'
import { Link } from 'react-router-dom'
import heroImage from '../../assets/hero-entre-cartuchos.webp'

export const HeroSection = styled.section`
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  min-height: clamp(320px, 26vw, 400px);

  background-image:
    linear-gradient(
      90deg,
      #12110f 0%,
      #12110f 40%,
      transparent 60%
    ),
    url(${heroImage});

  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  background-size: 100% 100%, auto 100%;
  background-position: center, right center;
  background-repeat: no-repeat;

  &::before {
    content: '';
    position: absolute;
    top: -15%;
    left: -20px;
    width: 66px;
    height: 130%;
    transform: skewX(-28deg);
    background: linear-gradient(
      90deg,
      #86251f 0% 33%,
      #c6543b 33% 66%,
      #f3b458 66% 100%
    );
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: column;
    align-items: stretch;
    background-image: none;
    min-height: auto;

    &::before {
      display: none;
    }

    &::after {
      content: '';
      display: block;
      height: clamp(190px, 40vw, 320px);
      background-image:
        linear-gradient(to bottom, #12110f, transparent 30%),
        url(${heroImage});
      background-size: cover;
      background-position: right center;
    }
  }
`

export const HeroContent = styled.div`
  position: relative;
  width: 100%;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: 40px ${({ theme }) => theme.layout.gutter};
  padding-left: clamp(80px, 8vw, 128px);

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 32px ${({ theme }) => theme.layout.gutter};
  }
`

export const HeroTitle = styled.h1`
  max-width: min(650px, 49vw);
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(34px, 4vw, 58px);
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -1.5px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    max-width: 100%;
  }
`

export const HeroDescription = styled.p`
  max-width: min(620px, 48vw);
  margin-top: ${({ theme }) => theme.spacing.md};
  font-size: clamp(16px, 1.4vw, 21px);
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.text};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    max-width: 100%;
  }
`

export const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.md};
  margin-top: ${({ theme }) => theme.spacing.lg};
  max-width: min(650px, 48vw);

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    max-width: 100%;
  }
`

export const HeroLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  min-height: 50px;
  padding: 12px 24px;
  border-radius: ${({ theme }) => theme.radius.md};
  font-weight: 700;

  background: ${({ theme, $primary }) =>
    $primary ? theme.colors.accent : '#12110f80'};

  color: ${({ theme, $primary }) =>
    $primary ? theme.colors.accentText : theme.colors.text};

  border: 2px solid ${({ theme, $primary }) =>
    $primary ? theme.colors.accent : theme.colors.text};

  transition: background 0.2s ease;

  &:hover {
    background: ${({ theme, $primary }) =>
      $primary ? theme.colors.accentHover : theme.colors.surfaceAlt};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 100%;
  }
`