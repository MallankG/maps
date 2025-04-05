import ItineraryList from './ItineraryList';
import MapView from './MapView';
import GoogleRouteMap from './GoogleRouteMap'; // Ensure this path is correct

const ItineraryMap = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div className="col-span-1">
        <ItineraryList />
      </div>
      <div className="col-span-3">
        <MapView />
      </div>
      <div>
      <GoogleRouteMap
          origin={{ lat: 19.076, lng: 72.8777 }}
          destination={{ lat: 19.2183, lng: 72.9781 }}
        />
      </div>
    </div>
  );
};


export default ItineraryMap;
