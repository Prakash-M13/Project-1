import logo from './logo.svg';
import './App.css';
import Minato from './Props/SpreadOperators';
import Hashirama from './Props/SingleMultiplePassingObjects';
import DestructuringProps from './Props/DestructuringProps';
import PropsChild from './Props/PropsChild';
import PassingProps from './Props/PassingProps';
import ConditionalRendering from './Props/ConditionalRendering';

function App() {
  const sunade={
    name:"Prakash",
    subject:"FSD",
    section:"B",}

    const hinata={
      peyar:"Home",
      id:22,
      fav:"Games"
    }
     function showalert(){
      alert(
        "You are Alerted"
      )
    }
  
  return (
    <div className='App'>
      
      <Hashirama name="Prakash" age={22} city="Theni" detail={hinata}/>
      <DestructuringProps gender={"Male"} hobby={"Games"} aim={"Developer"}/>
      <PropsChild game={"Free Fire 🔥🔥"}><h1>Hii survivor</h1></PropsChild>
      <PassingProps onPress={showalert}/>
      <ConditionalRendering Name="Praksh" age={22}/>
      <Minato {...sunade }/><hr></hr>
    </div>
  );
}

export default App;
