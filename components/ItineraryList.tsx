import demoItinerary from '../data/demoItinerary';

const ItineraryList = () => (
  <div className="bg-white border p-4 rounded shadow max-h-[600px] overflow-y-auto">
    <h2 className="font-semibold text-lg mb-4">Itinerary</h2>
    <ul className="text-sm space-y-3">
      {demoItinerary.map((stop, idx) => (
        <li key={idx}>
          <strong>{idx + 1}. {stop.name}</strong>
          <div className="text-gray-600">Time: {stop.time}</div>
        </li>
      ))}
    </ul>
  </div>
);

export default ItineraryList;
