
import Nav from './components/Nav';
import Mainroutes from './Routes/mainroutes';

const App = () => {


  return (
    <div className='w-screen h-screen bg-gray-800 text-white px-[10%]'>
      <Nav/>
      <Mainroutes />
    </div>
  )
}

export default App;