import {GeneralInfo} from "./components/genInfo.jsx";
import {useState} from "react";
import {EduInfo} from "./components/eduInfo.jsx";
import {Experience} from "./components/experience.jsx";

import {CV} from "./components/cv.jsx";

export default function App(){


  const [showCV, setShowCV] = useState(false);
  const [showForm, setShowForm] = useState(true);

  const handleClick = (event) => {
    event.preventDefault();
    setShowCV(true);
    setShowForm(false);
  }

  const edit = () => {
    setShowForm(true);
    setShowCV(false);
  }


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
    {showForm && (<form>
      <GeneralInfo genInfo={genInfo} setgenInfo={setgenInfo}/>
      <EduInfo eduInfo={eduInfo} seteduInfo={seteduInfo}/>
      <Experience experience={experience} setexperience = {setexperience}/>


      <br/>
       <button type="submit" onClick= {handleClick}>Submit</button>
    </form>)
    }
    


 {showCV? <CV genInfo={genInfo} eduInfo={eduInfo} experience={experience} edit={edit}/>: null} 

</>
  )
}