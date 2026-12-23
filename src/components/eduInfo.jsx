export function EduInfo({eduInfo, seteduInfo}){
    return(
        <>
     <div className="form-section">
        <legend>Educational Information</legend>

        <label>School</label>
            <input type = "text"
            value= {eduInfo.school}
            onChange = {(event)=> (seteduInfo({...eduInfo, school: event.target.value}))}
            ></input>

        <label>Course</label>
            <input type="text"
            value = {eduInfo.course}
            onChange = {(event)=> (seteduInfo({...eduInfo, course: event.target.value}))}
            ></input>

        <label>Year Graduated</label>
              <input type="text"
            value = {eduInfo.year}
            onChange = {(event)=> (seteduInfo({...eduInfo, year: event.target.value}))}
            ></input>
            </div>
        </>
    )
}