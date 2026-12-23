
export function GeneralInfo({genInfo, setgenInfo}){

    
    return(
        <>
        <div className="form-section">

            <legend>General Information</legend>
            <label>Name</label>
            <input type="text"
                value={genInfo.name}
                onChange = {(event)=> (setgenInfo({...genInfo, name: event.target.value}))}
                ></input>


                <label>Email</label>
                <input type="email"
                value={genInfo.email}
                onChange = {(event)=> (setgenInfo({...genInfo, email: event.target.value}))}
                ></input>


            <label>Phone</label>
                <input type = "text"
                value = {genInfo.phone}
                onChange = {(event)=>(setgenInfo({...genInfo, phone: event.target.value}))}
                ></input>

                </div>
        </>
    )
}