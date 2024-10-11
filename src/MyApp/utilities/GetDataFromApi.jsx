import ConvTimeIn12hr from "./ConvTimeIn12hr";
import IconCodeToIcon from "./IconCodeToIcon";

const GetDataFromApi = async (urlData, setApi) => {
  try {
    let url = `https://api.openweathermap.org/data/2.5/weather?${urlData}&units=metric&appid=${
      import.meta.env.VITE_MY_API_KEY
    }`;
    const res = await fetch(url);
    const myData = await res.json();

    // console.log(myData);

    const { temp, humidity, pressure } = myData.main;
    const { main, description, icon } = myData.weather[0];
    const { name } = myData;
    const { speed } = myData.wind;
    const { country, sunrise, sunset } = myData.sys;

    const tempFl = Math.floor(temp);
    const speedkmph = Math.floor(speed * (18 / 5));
    const sunRise = ConvTimeIn12hr(sunrise);
    const sunSet = ConvTimeIn12hr(sunset);

    const iconName = IconCodeToIcon(icon);

    setApi((preValue) => {
      return {
        ...preValue,
        ...iconName,
        tempFl,
        humidity,
        pressure,
        main,
        description,
        icon,
        name,
        speedkmph,
        country,
        sunRise,
        sunSet,
      };
    });
  } catch (error) {
    console.log(error);
  }
};

export default GetDataFromApi;
