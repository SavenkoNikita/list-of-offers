import { Listing } from './Listing';
import { items } from './data';
import './App.css';

function App() {
  return (
    <div>
      <Listing items={items} />
    </div>
  );
}

export default App;