import React from 'react'

const App = () => {

  // let marks = 20;
  // return (
  //   <div>
  //     {marks>=35 && <h1>You have passed </h1>}
      
  //   </div>
  // )


// let marks = 65;
//   return(
//     <>
//     {(marks>=50)? <h1>pass</h1>:<h1>fail</h1>}
//     </>
//   )

let marks = 20;
if(marks>=35 && marks <60){
  return(
    <h2>second class</h2>
  )
}else if(marks>=60 && marks<85){

  return(
    <h1>First class</h1>
  )
}else if (marks>=85 && marks <=100){
  return(
    <h1>distinction class</h1>
  )
}else{
  return(
    <h1>fail</h1>
  )
}

}

export default App
