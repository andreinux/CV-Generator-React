import {GeneralInfo} from "./components/genInfo.jsx";
import {useState} from "react";
import {EduInfo} from "./components/eduInfo.jsx";
import {Experience} from "./components/experience.jsx";

import {CV} from "./components/cv.jsx";

export default function App(){


  const handleClick = (event) => (
    event.preventDefault()
  )


  const [genInfo, setgenInfo] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const [eduInfo, seteduInfo] = useState({
    school: "",
    course: "",
    year: ""
  })


  const [experience, setexperience] = useState({
    company: "",
    position: "",
    responsibility: ""
  })


  return(
    <>
    <form>
      <GeneralInfo genInfo={genInfo} setgenInfo={setgenInfo}/>
      <EduInfo eduInfo={eduInfo} seteduInfo={seteduInfo}/>
      <Experience experience={experience} setexperience = {setexperience}/>


      <br/>
       <button type="submit" onClick= {handleClick}>Submit</button>
    </form>


<CV genInfo={genInfo} eduInfo={eduInfo} experience={experience}/>

</>
  )
}