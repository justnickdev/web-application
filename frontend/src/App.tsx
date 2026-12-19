import { DialogProvider } from "./components/DialogProvider";
import { Header } from "./components/Header";
import { Provider } from "react-redux";
import { store } from "./store";
import { Game } from "./components/Game";
import { MessageBox } from "./components/MessageBox";

function App() {
  return (
    <Provider store={store}>
      <DialogProvider>
        <Header />
        <main>
          <Game />
          <MessageBox />
        </main>
      </DialogProvider>
    </Provider>
  );
}

export default App;
