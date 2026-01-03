import Logo from "../images/icon-star.svg";
import { Button } from "./ui/button";

const Rating = ({ rating, setRating, setSubmit }) => {

  const handleSubmit = () => {
     if(rating){
       setSubmit(true)
     }
  }
  
  return (
    <div>
      <div className="bg-gray-900 p-10 rounded-2xl w-110 flex flex-col">
        <img src={Logo} width={40} className="p-2 bg-gray-500 rounded-full" />
        <h1 className="text-white">How did we do?</h1>
        <p className="text-white">
          Please let us know how we did with your support request.All feedback
          is appreciated to help us improve our offering!
        </p>
        <div>
          {[1, 2, 3, 4, 5].map((num) => (
            <Button
              key={num}
              onClick={() => setRating(num)}
              className={`rounded-full ${
                rating === num
                  ? "bg-white text-gray-900"
                  : "bg-gray-500 text-gray-900 hover:bg-orange-500"
              }`}
            >
              {num}
            </Button>
          ))}
        </div>
        <Button
        onClick={handleSubmit} 
        className="bg-orange-500 hover:bg-white text-gray-950">
          SUBMIT
        </Button>
      </div>
    </div>
  );
};

export default Rating;
