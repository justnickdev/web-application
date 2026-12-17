import { DialogProvider } from "./components/DialogProvider";
import { Header } from "./components/Header";
import { Provider } from "react-redux";
import { store } from "./store";

function App() {
  return (
    <Provider store={store}>
      <DialogProvider>
        <Header />
        <main></main>
      </DialogProvider>
    </Provider>
  );
}

export default App;
