import { useState } from "react"


function MicroChallenge() {
  const [solution , setSolution]=useState("")
  const [submissionMessage,setSubmissionMessage]=useState("")
 const handleSubmit=()=>{
 if(solution.trim()===""){
    setSubmissionMessage('Please enter soultion first')
  }else
   setSubmissionMessage('submitted successfully')
  
 }
  return (
    <div>
      <h1>Micro Challenge</h1>
      <p>Description</p>
      <textarea value={solution} className="border-2 w-full p-1" onChange={(e)=>setSolution(e.target.value)}></textarea>
       <div>Count:{solution.length}</div>
      <button onClick={handleSubmit} disabled={solution.trim() === " "}  className="border-2 p-2 ">submit</button>
      <button onClick={()=>{setSolution("");setSubmissionMessage("")}}>Reset</button>
      <p>{submissionMessage}</p>
    </div>
  )
}

export default MicroChallenge
