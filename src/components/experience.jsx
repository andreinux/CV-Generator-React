export function Experience({experience, setexperience}){
    return(
        <>


        <div className="form-section">
        <legend>Practical Experience</legend>

        <label>Company</label>
            <input type="text"
            value = {experience.company}
            onChange = {(event)=> (setexperience({...experience, company: event.target.value}))}
            ></input>


              <label>Position Title</label>
             <input type="text"
            value = {experience.position}
            onChange = {(event)=> (setexperience({...experience, position: event.target.value}))}
            ></input>


              <label>Responsibilities</label>
             <input type="text"
            value = {experience.responsisbility}
            onChange = {(event)=> (setexperience({...experience, responsibility: event.target.value}))}
            ></input>

           </div>
        </>
    )
}