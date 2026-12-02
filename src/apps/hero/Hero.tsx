import { profile } from '../../data/profile'
import styled from 'styled-components'

const HeroSection = styled.section`
  padding: ${({ theme }) => theme.spacing.xl} ${({ theme }) => theme.spacing.md};
  max-width: 480px;
`

const HeroRole = styled.p`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.muted};
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`

const EmPhase = styled.em`
  font-weight: 600;
`

const HeroDescription = styled.p`
  color: ${({ theme }) => theme.colors.muted};
  margin-top: ${({ theme }) => theme.spacing.xs};
`

export const Hero = () => (
  <HeroSection>
    <HeroRole>{profile.title}</HeroRole>
    <h1>
      <EmPhase>{profile.headline}</EmPhase> {profile.headlineSuffix}
    </h1>
    <HeroDescription>{profile.about}</HeroDescription>
  </HeroSection>
)
