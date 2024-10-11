const ConvTimeIn12hr = (timestamp) => {
  const newTimeStamp = timestamp * 1000; //in milliseconds
  const dateFromTimestamp = new Date(newTimeStamp);

  const meridianTimeString = dateFromTimestamp.toLocaleTimeString("en-us");
  return meridianTimeString;
};

export default ConvTimeIn12hr;
