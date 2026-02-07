import './Trip.css'
const TripHeader = (props) => {
  return (
    <div className='trip-header'>
        <h1>{props.heading}</h1>
        <p>{props.text}</p>
      
    </div>
  )
}

export default TripHeader
