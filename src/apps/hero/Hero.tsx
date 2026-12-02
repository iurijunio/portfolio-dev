import { profile } from '../../data/profile'
import styled from 'styled-components'

const HeroSection = styled.section`
  padding: 2rem 1rem;
  max-width: 480px;
`

const HeroRole = styled.p`
  font-size: 0.875rem;
  color: #888;
  margin-bottom: 0.5rem;
`

const EmPhase = styled.em`
  font-weight: 600;
`

const HeroDescription = styled.p`
  color: #aaa;
  margin-top: 0.5rem;
`

export const Hero = () => (
  <HeroSection role="heading" aria-level="1">
    <HeroRole>{profile.title}</HeroRole>
    <h1>
      <EmPhase>{profile.headline}</EmPhase> há 10 anos.
    </h1>
    <HeroDescription>{profile.about}</HeroDescription>
  </HeroSection>
)
