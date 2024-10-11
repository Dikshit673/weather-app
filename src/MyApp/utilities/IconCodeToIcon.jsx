const IconCodeToIcon = (iconCode) => {
  if (iconCode === "01d" || iconCode === "01n") {
    return {
      iconClass: "fa-solid fa-sun ",
    };
  } else if (iconCode === "02d" || iconCode === "02n") {
    return {
      iconClass: "fa-solid fa-cloud-sun ",
    };
  } else if (iconCode === "03d" || iconCode === "03n") {
    return {
      iconClass: "fa-solid fa-cloud fa-fade",
    };
  } else if (iconCode === "04d" || iconCode === "04n") {
    return {
      iconClass: "fa-solid fa-cloud ",
    };
  } else if (iconCode === "09d" || iconCode === "09n") {
    return {
      iconClass: "fa-solid fa-cloud-showers-heavy ",
    };
  } else if (iconCode === "10d" || iconCode === "10n") {
    return {
      iconClass: "fa-solid fa-cloud-sun-rain ",
    };
  } else if (iconCode === "11d" || iconCode === "11n") {
    return {
      iconClass: "fa-solid fa-cloud-bolt",
    };
  } else if (iconCode === "13d" || iconCode === "13n") {
    return {
      iconClass: "fa-solid fa-snowflake ",
    };
  } else if (iconCode === "50d" || iconCode === "50n") {
    return {
      iconClass: "fa-solid fa-align-center ",
    };
  }
};

export default IconCodeToIcon;
