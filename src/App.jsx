// // // import Student from './Student';
// // // const studentData =[{
// // //   name:"appu",
// // //   study:"b-tech",
// // //   yofj:2023,
// // //   yofp:2027,
// // // },
// // // {
// // //   name:"kittu",
// // //   study:"bba",
// // //   yofj:2015,
// // //   yofp:2019,
// // // }
// // // ]



// // // //<div>{<Student studentData={studentData}/>}</div>;



// // // import React from "react";
// // // // import Products1 from './Products1'; 

// // // function App() {
// // //   return (
// // //     <div className="App">
// // //       <Products1/>
// // //     </div>
// // //     {<Counter />}
// // //   );
// // // }

// // // export default App;


// // // import React from "react";
// // // import Practice1 from './Practice1'; 

// // // function App() {
// // //   return (
// // //     <>
// // //     {<Practice1 />}</>
// // //   );
// // // }

// // // export default App;

// // import React from 'react';
// // import Parent from'./Parent';
// // function App()
// // {
// //   return (
// //     <div>
// //       {<Parent name="appu"/>}</div>
// // )
// // }


// // export default App;

// import Parent from "./Parent";
// import Child from "./Child";
// import Grandchild from "./Grandchild";
// import {createContext} from "react";
// export const nameContext=createContext();
// function App()
// {
  
//   return (<div>
//     <Users></Users>
//   </div>
//   );
// }
// export default App;

import React from 'react';
import ProductList from './ProductList';

const App = () => {
  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>🛍️ Fake Store</h1>
      <ProductList />
    </div>
  );
};

export default App;
