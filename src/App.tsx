import { DialogProvider } from "./components/DialogProvider";
import { Header } from "./components/Header";

function App() {
  return (
    <>
      <DialogProvider>
        <Header />
        <main></main>
      </DialogProvider>
    </>
  );
}

export default App;
