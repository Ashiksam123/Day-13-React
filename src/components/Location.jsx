import React from "react";
import useGeolocation from "../hooks/UseGeolocation";

const Location = () => {
  const { latitude, longitude, loading, error } = useGeolocation();

  if (loading) return <p>Getting location...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Your Location</h2>
      <p>Latitude: {latitude}</p>
      <p>Longitude: {longitude}</p>
    </div>
  );
};

export default Location;
