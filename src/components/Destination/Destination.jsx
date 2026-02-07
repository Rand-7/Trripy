// Destination.jsx
import DestinationData from "./DestinationData";
import TripHeader from "../Trip/TripHeader"; // استدعاء المكون المشترك
import "./Destination.css";

const Destination = () => {
  return (
    <div className="destination">
      <div className="container">
        {/* استخدام الـ Props للعنوان والجملة هنا أيضاً */}
        <TripHeader 
          heading="Popular Destinations" 
          text="Tours give you the opportunity to see a lot, within a time frame." 
        />

        <DestinationData
          className="first-des"
          heading="Mt. Daguldul, Batangas"
          text="One of the most iconic views in luzon, Mt. Taal boosts a Volcano inside a lake inside an island. If you fancy a closer look, the hike up to the crater is a mere 45 minutes, and is easy enough for beginners. Guides will assist you most of the way, and you'll see the peculiar environment found on an active volcano, including volcanic rocks and steam vents. The hike can be dusty and hot, so plan for an early morning trip, and then unwind with some bulalo before heading back home!."
          img1="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
          img2="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
        />

        <DestinationData
          className="first-des-reverse"
          heading="Taal Volcano, Batangas"
          text="A nice trek in southern Batangas is the coastal mountain of San Juan, Mt. Daguldul. The name ‘Daguldul’ or ‘Daguldol’ has been used since olden days. It has an onomatopoeic feeling – that of suspense and grandness. Maybe it describes the grandeur of the range and the abrupt rolling of its slopes.Actually a small mountain range, Mt. Daguldul has several ‘gems’ to offer. First, there is the unique seascape that greets the hiker on the intial beach trail. Then, there is trail, moderate in difficulty, passing by woodlands and light forests. In some parts, the greenery is total."
          img1="https://images.unsplash.com/photo-1470770841072-f978cf4d019e"
          img2="https://images.unsplash.com/photo-1441974231531-c6227db76b6e"
        />
      </div>
    </div>
  );
};

export default Destination;