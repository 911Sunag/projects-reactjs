import thankYouIMG from '../images/illustration-thank-you.svg';


const Thankyou = ({rating}) => {
  return (
    <div className='bg-gray-900 p-10 rounded-2xl w-110 flex flex-col'>
        <img src={thankYouIMG} alt="" width={150}/>

        <div className='text-orange-500'>
            <p>You Selected <span>{rating}</span> out of 5</p>
        </div>

        <div className='text-white'>
            <h1>ThankYou</h1>
            <p>We appreciate you taking the time to give a rating. if you ever need more support,dont't hesitate to get in touch!</p>
        </div>
    </div>
  )
}

export default Thankyou