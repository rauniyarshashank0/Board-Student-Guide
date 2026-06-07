import React,{useState} from "react";

function BookRecommendation(){

 const [subject,setSubject]=useState("");
 const [book,setBook]=useState("");

 const recommend=()=>{

 if(subject==="Maths")
 setBook("R.D Sharma, R.S Aggarwal");

 else if(subject==="Physics")
 setBook("NCERT, H.C Verma");

 else if(subject==="Chemistry")
 setBook("NCERT, O.P Tandon");

 else if(subject==="Biology")
 setBook("NCERT, Trueman Biology");

 else
 setBook("NCERT");
 }

 return(
  <div className="card">

   <h2>Recommended Authors</h2>

   <select onChange={(e)=>setSubject(e.target.value)}>
      <option>Select Subject</option>
      <option>Maths</option>
      <option>Physics</option>
      <option>Chemistry</option>
      <option>Biology</option>
   </select>

   <button onClick={recommend}>
      Get Recommendation
   </button>

   <h3>{book}</h3>

  </div>
 )
}

export default BookRecommendation;