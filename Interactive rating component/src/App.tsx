import { useState } from "react"
import Rating from "./components/Rating"
import Thankyou from "./components/Thankyou"


const App = () => {

  const [rating, setRating] = useState(null);
  const [submit, setSubmit] = useState(false);

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-500">
      <section>
        {!submit ?<Rating rating={rating} setRating={setRating} setSubmit={setSubmit}/> :<Thankyou rating={rating}/>}
      </section>
    </main>
  )
}

export default App