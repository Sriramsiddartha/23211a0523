import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [limit, setLimit] = useState(0)

  return (
    <div>
      <h1>Notification App</h1>
      <h3>Enter the Notification priority number</h3>
      <input type="number" placeholder="Priority" />


      <button onClick={() => setLimit(limit + 1)}>Submit</button>
      <h1>Priority: {limit}</h1>
      <h1>Notification List</h1>
      {/* <div>
        <h3>Notification ID</h3>
        {last_list.map((id, index) => (
          <p key={index}>{id}</p>
        ))}
      </div> */}

      
  

      


    </div>

  )
}
function getdata(url) {
  fetch(url)
    .then(response => response.json())
    .then(data => {
      console.log(data);
      return data;
    })
    .catch(error => {
      console.error('Error fetching data:', error);
    });
}

function notflist(data)
{
  result=[]
  for (let i = 0; i < data.length; i++) {
    result.push(data[i].get("id"));
    result.push(data[i].get("type"));

    
    
  }
  return result;
}
function getNotification(data) {
  data_id=data.get("id")
  data_type=data.get("type")
  if (data_type=="placement") {
    priority=1;
  }
  else if(data_type=="Result") {
    priority=2;
  }
  else if(data_type=="Event") {
    priority=3;
  }
  else{
    priority=4;
  }
  return priority;
}
function ans(data) {
  final_list=[]
  data_list=[]
  data_list=getNotification(data)
  for(let i=0;i<data_list.length;i++)
  {
    final_list.push(data_list[i].add("priority"));
  }
  list=[]
  for (let i = 0; i < data.length; i++) {
    if (getNotification(data[i]) <= priority) {
      list.push(data[i]);
    }
  }
  return final_list;
}
function sortbyPriority(data) {
  answer1=[]
  answer1=ans(data)
  answer1.sort((a, b) => getNotification(b) - getNotification(a));
  return answer1;
}
function show()
{
  x=[]
  last_list=[]
  x=sortbyPriority(data)
  for(let i=0;i<x.length;i++)
  {
    if(x.priority==1)
    {
      last_list.push(x[i].get("id"));
      
    }
    else if(x.priority==2)
    {
      last_list.push(x[i].get("id"));
    }
    else if(x.priority==3)
    {
      last_list.push(x[i].get("id"));
    }
    else
    {
      last_list.push(x[i].get("id"));
  }
}
}
function display()
{
  print("The final list of notification is:")
  for(let i=0;i<last_list.length;i++)
  {
    print(last_list[i]);
  }
}

export default App
