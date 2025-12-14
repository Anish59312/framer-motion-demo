import './App.css'
import {motion} from "framer-motion"

function App() {

  return (
    <div className='w-screen h-full'>
    <section className='min-h-screen flex items-center justify-center'>
      <h1> Welcome to My Site</h1>
    </section>

{/* Animated Section */}
    <section className='min-h-screen bg-purple-500 flex items-center justify-center'>
      <motion.div
        className="text-center text-2xl"
        initial={{ opacity:0, y:100 }}
        whileInView={{ opacity:1, y:0 }}
        transition={{ duration: 1, ease:"easeOut"}}
        viewport={{once:true}}  /* only plays the animation once - I'm not a fan of setting this true */
      >
        Hello from the framer motion div
      </motion.div>
    </section>
    <section className='min-h-screen flex items-center justify-center'>
        Thank you for visiting
    </section>
    </div>
  )
}

export default App
