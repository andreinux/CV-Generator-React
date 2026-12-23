import "../styles/cv.css"


export function CV({genInfo, eduInfo, experience}){
    return(
        <div>
            <h1>General Information</h1>
            <h2>{genInfo.name}</h2>
            <p>{genInfo.email}</p>
            <p>{genInfo.phone}</p>
            
            <h1>Education Information</h1>
            <h2>{eduInfo.school}</h2>
            <h2>{eduInfo.course}</h2>
            <h2>{eduInfo.year}</h2>

            <h1>Practical Experience</h1>
            <h2>{experience.company}</h2>
            <h2>{experience.position}</h2>
            <h3>{experience.responsibility}</h3>
        </div>
    )
}