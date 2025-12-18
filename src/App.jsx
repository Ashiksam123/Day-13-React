import Counter from "./components/Counter";
import ToggleExample from "./components/ToggleExample";
import Theme from "./components/Theme";
import Users from "./components/User";
import Form from "./components/Form";
import Search from "./components/Search";
import Counters from "./components/Counters";
import ClipboardExample from "./components/ClipboardExample";
import Responsive from "./components/Responsive";
import Location from "./components/Location";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  return (
    <>
    <div>
      <h1>Custom useCounter Hook</h1>
      <Counter />
    </div>
     <div>
      <h1>Custom useToggle Hook</h1>
      <ToggleExample />
    </div>
    <div>
      <h1>useLocalStorage Hook</h1>
      <Theme />
    </div>
    <h1>useFetch Hook</h1>
      <Users />
       <div>
      <h1>useInput Hook</h1>
      <Form />
    </div>
    <div>
      <h1>useDebounce Hook</h1>
      <Search />
    </div>
    <div>
      <h1>usePrevious Hook</h1>
      <Counters />
    </div>
    <h1>useClipboard Hook</h1>
      <ClipboardExample />
      <div>
      <h1>useMediaQuery Hook</h1>
      <Responsive />
    </div>
      <div>
      <h1>useGeolocation Hook</h1>
      <Location />
    </div>
     <div>
      <h1>useTheme Hook</h1>
      <ThemeToggle />
    </div>
    </>
  );
}

export default App;
