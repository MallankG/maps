import dynamic from 'next/dynamic';

const MapboxMap = dynamic(() => import('./MapboxMap'), { ssr: false });

const MapView = () => {
  return (
    <div className="mt-6">
      <MapboxMap />
    </div>
  );
};

export default MapView;
