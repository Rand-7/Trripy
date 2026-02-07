// Trip.jsx
import "./Trip.css";
import TripData from "./TripData";
import TripHeader from "./TripHeader";

function Trip() {
  return (
    <div className="trip">
      <div className="container">
        <TripHeader 
          heading="Recent Trips" 
          text="You can discover unique destinations using Google Maps." 
        />

        <div className="tripcard">
          <TripData
            image="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
            heading="Trip in Indonesia"
            text="Indonesia, officially the Republic of Indonesia, is a country in Southeast Asia and Oceania between the Indian and Pacific oceans."
          />

          <TripData
            image="https://images.unsplash.com/photo-1470770841072-f978cf4d019e"
            heading="Trip in Malaysia"
            text="Malaysia is a country in Southeast Asia. The federal constitutional monarchy consists of thirteen states and three federal territories."
          />

          <TripData
            image="https://images.unsplash.com/photo-1441974231531-c6227db76b6e"
            heading="Trip in France"
            text="France, officially the French Republic, is a transcontinental country predominantly located in Western Europe."
          />
        </div>
      </div>
    </div>
  );
}

export default Trip;