import { useState, useEffect } from "react";
import ConvTimeIn12hr from "../utilities/ConvTimeIn12hr";
import GetDataFromApi from "../utilities/GetDataFromApi";

const myTS = new Date().getTime() / 1000;

const HeaderCom = () => {
  const [api, setApi] = useState({}); // for api object
  const [city, setCity] = useState(""); // for city
  const [input, setInput] = useState(""); // for input field
  const [currTime, setCurrTime] = useState(ConvTimeIn12hr(myTS)); // for time state
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [error, setError] = useState(null);

  setInterval(() => {
    const tempTS = new Date().getTime() / 1000;
    const myNewTime = ConvTimeIn12hr(tempTS);
    setCurrTime(myNewTime);
  }, 1000);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLatitude(position.coords.latitude);
          setLongitude(position.coords.longitude);
        },
        (err) => {
          setError(err.message);
          setCity("New Delhi");
        }
      );
    } else {
      setError("Geolocation is not supported by this browser.");
    }
    // console.log("geolocation");
  }, []);

  useEffect(() => {
    if (latitude && longitude) {
      let SearchOption = `lat=${latitude}&lon=${longitude}`;
      // console.log("lat,lon");
      GetDataFromApi(SearchOption, setApi);
    }
  }, [latitude, longitude]);

  useEffect(() => {
    if (city) {
      let SearchOption = `q=${city}`;
      // console.log("city");
      GetDataFromApi(SearchOption, setApi);
    }
  }, [city]);

  const eventsItem = (e) => {
    setInput(e.target.value);
  };

  const searchItem = () => {
    if (!input) {
      alert("Search Valid city");
    } else {
      setCity(input);
      setInput("");
    }

    // console.log("api :", api);
    // console.log("newIcon :", newIcon)
    // console.log("city :", city)
    // console.log("input :", input)
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      searchItem();
    }
  };

  const {
    tempFl,
    humidity,
    pressure,
    name,
    speedkmph,
    country,
    sunRise,
    sunSet,
    iconClass,
    description,
  } = api;

  return (
    <>
      <section className="main-section">
        <div className="container ">
          <div className="row ps-2 pe-2 d-flex flex-column justify-content-center align-items-center">
            <div className="col-10 col-md-8 col-lg-6 d-flex align-items-center ">
              <div className="center-div ">
                <div className="container">
                  <div className="container">
                    <div className="row dis-flx">
                      <div className="col-10 col-md-8 col-lg-6 mt-5">
                        <div className="d-flex for-input-div">
                          <input
                            className=" for-input-field"
                            type="search"
                            placeholder="Search"
                            aria-label="Search"
                            onKeyUp={handleKeyPress}
                            onChange={eventsItem}
                            value={input}
                          />
                          <button
                            className="btn  for-input-button"
                            title="search"
                            type="submit"
                            onClick={searchItem}
                          >
                            <i className="fa-solid fa-magnifying-glass"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="container">
                    <div className="row">
                      <div className="col-6 mt-5 dis-flx">
                        <div className="for-icons bg-color">
                          <h3 className=" h-75 displ-flx">
                            <i className={iconClass}></i>
                          </h3>
                          <p className=" h-25 displ-flx">{description}</p>
                        </div>
                      </div>
                      <div className="col-6 mt-5 dis-flx">
                        <div className="for-city bg-color">
                          <h3 className=" h-75 displ-flx">
                            {tempFl}
                            <span>℃</span>
                          </h3>
                          <p className=" h-25 displ-flx">
                            {" "}
                            {name},{country}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="container">
                    <div className="row">
                      <div className="col-6 mt-5">
                        <div className="bg-color">
                          <div className="text-center p-2">
                            <h3>Sunrise</h3>
                            <p className="m-0">{sunRise}</p>
                          </div>
                        </div>
                      </div>

                      <div className="col-6 mt-5">
                        <div className="bg-color">
                          <div className="text-center p-2">
                            <h3>Sunset</h3>
                            <p className="m-0">{sunSet}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="container">
                    <div className="row">
                      <div className="col-12 mt-5">
                        <div className="bg-color for-Time">
                          <h2 className="text-center">Current Time</h2>
                          <p className="text-center m-0">{currTime}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="container">
                    <div className="row mb-5 d-flex flex-wrap">
                      <div className="col-6 mt-5">
                        <div className=" bg-color p-3 p-lg-0">
                          <div className="row for-box-data">
                            <div className="col-3 p-3 displ-flx">
                              <i className="fa-solid fa-wind"></i>
                            </div>
                            <div className="col-9 p-3">
                              <h3>Speed</h3>
                              <p>{speedkmph} km/h</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-6 mt-5">
                        <div className=" bg-color p-3 p-lg-0">
                          <div className="row for-box-data">
                            <div className="col-3 p-3 displ-flx">
                              <i className="fa-solid fa-gauge"></i>
                            </div>
                            <div className="col-9 p-3">
                              <h3>Pressure</h3>
                              <p>{pressure} hPa</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-6 mt-5">
                        <div className=" bg-color p-3 p-lg-0">
                          <div className="row for-box-data">
                            <div className="col-3 p-3 displ-flx">
                              <i className="fa-solid fa-droplet"></i>
                            </div>
                            <div className="col-9 p-3">
                              <h3>Humidity</h3>
                              <p>{humidity} %</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeaderCom;
