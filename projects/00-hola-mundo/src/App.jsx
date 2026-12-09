import './App.css'
import { TwitterFollowCard } from './TwitterFollowCard'

export function App() {
  return (
    <>
      <TwitterFollowCard isFollowimg userName="AlexanderFtn06" name="Alexande Faustino" />
      <TwitterFollowCard isFollowimg={false} userName="ArisGuimera" name="Aris Guimera" />
      <TwitterFollowCard isFollowimg userName="ArisGuimera" name="Aris Guimera" />
      <TwitterFollowCard isFollowimg userName="ArisGuimera" name="Aris Guimera" />
      <TwitterFollowCard isFollowimg userName="ArisGuimera" name="Aris Guimera" />

    </>
  )
}