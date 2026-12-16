import { useState } from 'react'
import './App.css'
import { TwitterFollowCard } from './TwitterFollowCard.jsx'

const users = [
    {
        userName: 'midudev',
        name: 'Miguel Angel Duran',
        isFollowing:false

    },
    {
        userName: 'TMChein',
        name: 'Tomas',
        isFollowing:false

    },
    {
        userName: 'AlexanderFtn06',
        name: 'Alexander Faustino ',
        isFollowing:true
    }

]
export function App () {    
    return (
        <section className="App">
            {
                users.map(({userName,name,isFollowing}) => (  
                    <TwitterFollowCard
                        userName={userName}
                        name = {name}
                        initialIsFollowing = {isFollowing}
                    >
                        {name}
                    </TwitterFollowCard>
                    
                ))
            }
            
        </section>
    )
}