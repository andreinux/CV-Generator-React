import {GeneralInfo} from "./components/genInfo.jsx";
import {useState} from "react";
import {EduInfo} from "./components/eduInfo.jsx";
import {Experience} from "./components/experience.jsx";
import {Home} from "./components/home.jsx";
import "./App.css";

import {CV} from "./components/cv.jsx";

export default function App(){


  const [showCV, setShowCV] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [home, setHome] = useState(true);

  const handleClick = (event) => {
    event.preventDefault();
    setShowCV(true);
    setShowForm(false);
  }

  const edit = () => {
    setShowForm(true);
    setShowCV(false);
  }

  const onStart = ()=> {
    setShowForm(true);
    setHome(false);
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

    <h1 className = "brand">CareerCanvas</h1>
    {home && <Home onStart={onStart}/>}
    
    {showForm && (<form>
      <GeneralInfo genInfo={genInfo} setgenInfo={setgenInfo}/>
      <EduInfo eduInfo={eduInfo} seteduInfo={seteduInfo}/>
      <Experience experience={experience} setexperience = {setexperience}/>


      <br/>
       <button type="submit" onClick= {handleClick} className = "submit-btn">Submit</button>
    </form>)
    }
    


 {showCV? <CV genInfo={genInfo} eduInfo={eduInfo} experience={experience} edit={edit}/>: null} 

</>
  )
}