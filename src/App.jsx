 import Header from './Header.jsx'
 import StudentCard from './StudentCard.jsx'
 import AttendanceCounter from './AttendanceCounter.jsx'
// import CourseCard from './CourseCard.jsx'
// import SkillList from './SkillList.jsx'
// import {useState} from 'react'

function App() {

// const [count, setCount] = useState(0);
// const [byTen, setByTen] = useState(10);
// const [counts, setCounts] = useState(0);

// const increment = () => setCounts(counts + 1);
// const decrement = () => setCounts(counts - 1);

//   return (
//     <div>
//       {/* <HeaderBanner/>
//       <CourseCard/>
//       <SkillList/> */}
      // <p>Count: {counts}</p>
      // <button onClick = {increment}>+</button>
      // <button onClick = {decrement}>-</button>

      // <p>Count: {count}</p>
      // <button onClick = {() => setCount(count + 1)}>Increment </button>
      // <button onClick = {() => setCount(count - 1)}>Decrement</button>
      // <button onClick = {() => setCount(0)}>Reset</button>

      // <p>Count by Ten: {byTen}</p>
      // <button onClick = {() => setByTen(count + 10)}>Increment +</button>
      // <button onClick = {() => setByTen(count - 10)}>Decrement -</button>
      // <button onClick = {() => setByTen(0)}>Reset</button>


      
//     </div>
//   )
// }
return (
  <div>
    <Header/>
    <StudentCard name="Angel Cruz" age={20} course="BSIT" isRegular={true}/>
    <StudentCard name="John Reserva" age={21} course="BSCS" isRegular={false}/>
    <StudentCard name="Kervee Smith" age={19} course="BSIT" isRegular={true}/>
    <AttendanceCounter/>

      {/* <p>Students Present: {count}</p>
      <button onClick = {() => setCount(count + 1)}>Mark Present </button>
      <button onClick = {() => setCount(count - 1)}>Undo</button>
      <button onClick = {() => setCount(0)}>Reset</button> */}
  </div>
)
}
 

export default App
