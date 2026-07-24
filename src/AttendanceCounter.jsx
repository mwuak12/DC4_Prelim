import {useState} from 'react'

function AttendanceCounter() {
    const [count, setCount] = useState(0);
return (
<div>
    <p>Students Present: {count}</p>
      <button onClick = {() => setCount(count + 1)}>Mark Present </button>
      <button onClick = {() => setCount(count - 1)}>Undo</button>
      <button onClick = {() => setCount(0)}>Reset</button>
</div>
);
}
export default AttendanceCounter