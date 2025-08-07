import React from 'react';
import Grandchild from './Grandchild';
const Child=()=>
{
  console.log("child's parent is:",name);
  
  return<div>{<Grandchild name={name}/>}</div>

}
export default Child;