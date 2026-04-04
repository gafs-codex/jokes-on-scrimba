import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
// import './App.css'
import './joke.css'
import JokeHeader from './components/Hjoke'
import jokesData from './joke'
import Jokes from './components/jokes'
import JokerEx from './components/joker'
import Message from './components/message'

function App() {
  const jokeElement = jokesData.map((jokes) => {
    return <Jokes
      setup={jokes.setup}
      punchline={jokes.punchline}
    />
  })

  return (
    <>
      <JokeHeader />
      <main className='jokes'>
        {jokeElement}
      </main>
      {/* <JokerEx /> */}
      <Message />
    </>

    //     //   <div className='jokes'>
    //     //     <Jokes
    //     //       setup="I got my daughter a fridge for her birthday."
    //     //       punchline="I can't wait to see her face light up when she opens it."
    //     //       upvotes={1}
    //     //       isPun={true}
    //     //     />
    //     //     <Jokes
    //     //       setup="What's the best thing about Switzerland?"
    //     //       punchline="I don't know, but the flag is a big plus!"
    //     //     />
    //     //     <Jokes
    //     //       setup="How did the hacker escape the police?"
    //     //       punchline="He just ransomware!"
    //     //     />
    //     //     <Jokes
    //     //       setup="Why do bees stay in the hive in the winter?"
    //     //       punchline="Swarm."
    //     //     />
    //     //   </div>
  )
}

export default App
