import "../styles/cv.css"


export function CV({genInfo, eduInfo, experience, edit}){
    return(
        <>
        
        <h1 className="head-title">Generated CV</h1>
        <div className="cv-container">

          
            
            <h1 className="name">{genInfo.name}</h1>
            <p>{genInfo.email}</p>
            <p>{genInfo.phone}</p>
            <hr/>
            
            <h1>Education</h1>
            <h2>{eduInfo.school}</h2>
            <h2>{eduInfo.course}</h2>
            <h2>{eduInfo.year}</h2>
     <hr/>
            <h1>Practical Experience</h1>
            <h2>{experience.company}</h2>
            <h2>{experience.position}</h2>
            <h3>{experience.responsibility}</h3>    
        </div>
            <button onClick={edit} type="button">Edit</button>
        </>
    )
}