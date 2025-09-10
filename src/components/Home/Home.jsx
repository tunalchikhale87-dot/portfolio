import React from 'react'
import PropsPractice from '../PropsPractice/PropsPractice';

const Home = () => {
  return (
    <div>
      <img src="https://media.geeksforgeeks.org/wp-content/uploads/20230926163338/Java-Full-Stack.png" alt="Full Stack" className='w-full' />
      <br /><br />
      <p style={{color:"red"}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor expedita doloribus sit qui commodi cum repellendus et voluptates itaque atque quam laborum voluptatum eum, accusamus animi nostrum culpa blanditiis iure!</p>
      <PropsPractice abc ='Home' xyz="Home.com"></PropsPractice>

    </div>
  )
}

export default Home
