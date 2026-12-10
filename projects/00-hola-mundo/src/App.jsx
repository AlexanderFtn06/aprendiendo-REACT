import { useState } from 'react'
import './App.css'
import { TwitterFollowCard } from './TwitterFollowCard.jsx'

export function App () {
    const [name, setName]= useState('AlexanderFtn06')
    return (
        <section className="App">
            <TwitterFollowCard userName={name}>
                Alexander Faustino 
            </TwitterFollowCard>

            <TwitterFollowCard userName="pheralb">
                Pablo Hernandez
            </TwitterFollowCard>

            <button onClick={() =>setName('midudev')}>
                Cambio nombre
            </button>
        </section>
    )
}