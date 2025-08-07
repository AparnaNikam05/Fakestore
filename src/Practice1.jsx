import React, { useEffect } from 'react';
const Practice1=()=>
{
  let[count,setCounter]=useState(0);
  let[num,setNum]=useState(0);
  const incrementEvent=()=>{
    setCounter(count+1);
    
  };
  useEffect(()=>{
    console.log("use effect")
  },[num,count]);
  return(
     <React.Fragment>
     <div> {count}</div>
       <button onClick={incrementEvent}>+</button>
       {/* <button onClick={decrementEvent}>-</button> */}
     </React.Fragment>
    )
}
export default Practice1;