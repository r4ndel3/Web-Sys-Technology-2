import Greeting from "../../Components/Greeting";
import Cards from "../../Components/Cards";
import { useState, useEffect } from "react";
import axios from "axios";

function About() {
  const [name, setName] = useState("Hi am Raymark");
  const [data, setData] = useState(null);
  const baseUrl = "https://dattebayo-api.onrender.com";

  const fetchData = async () => {
    try {
      const apiResdata = await axios.get(`${baseUrl}/characters`);
      console.log("Fetched Naruto data:", apiResdata);
      setData(apiResdata.data.characters);
    } catch (error) {
      console.error("Error fetching Naruto data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <h1>About Page</h1>
      {/* <Greeting pageTitle="About" name={name} aboutme="Education EVSU age 21"/> */}
      <Cards dragonballData={data} />
    </>
  );
}

export default About;