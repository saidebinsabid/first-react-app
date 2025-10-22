import { Suspense } from 'react';
import './App.css'
import Counter from './counter'
import Post from './Post';
import UserAll from './UserAll';
import ExampleUseEffect from './ExampleUseEffect';

const fetchPost = fetch('https://jsonplaceholder.typicode.com/posts').then(res=> res.json());


function App() {
  function handleClick(){
    alert("I am Clicked")
  }
  const handleClicked3 = ()=>{
    alert("Clicke 3")
  }
  const handleAdd3 = (num)=>{
    const newNum = num + 5;
    alert(newNum);
  }
  return (
    <>
   <button onClick={handleClick}>Click Me</button>
   <button onClick={function handleClick2(){
    alert("Clicked 2")
   }}>Click Me2</button>


   <button onClick={()=>{
    alert("Clicked 4")
   }}>Click Me4</button>
   
   <button onClick={handleClicked3}>Click 3</button>
   <button onClick={()=> handleAdd3(10)}>Add Button</button>

   <Counter></Counter>
   <Suspense fallback={<h3>Loading......</h3>}>
    <Post fetchPost={fetchPost}></Post>
   </Suspense>

   <UserAll></UserAll>

   <ExampleUseEffect></ExampleUseEffect>
    </>
  )
}


export default App
