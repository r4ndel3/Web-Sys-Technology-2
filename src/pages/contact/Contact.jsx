import Greeting from "../../Components/Greeting";
import Cards from "../../Components/Cards";
import { useState, useEffect } from "react";
import axios from "axios";

function Contact() {
  const [name, setName] = useState("Author");
  const [data, setData] = useState(null);
  const baseUrl = "https://rickandmortyapi.com/api";

  const fetchData = async () => {
    try {
      const apiResdata = await axios.get(`${baseUrl}/character`);
      console.log("Fetched Rick and Morty data:", apiResdata);
      setData(apiResdata.data.results);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <h1>Contact Page</h1>
      {/* <Greeting pageTitle="Contact" name={name} cemail="Company" bio="Bio"/> */}
      <Cards dragonballData={data} />
    </>
  );
}

export default Contact;