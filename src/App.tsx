import { ThemeProvider } from "@/providers";
import WebLayout from "@/layouts/WebLayout";

function App() {
  return (
    <ThemeProvider>
      <WebLayout>
        <h1>Hello World</h1>
      </WebLayout>
    </ThemeProvider>
  );
}

export default App;
