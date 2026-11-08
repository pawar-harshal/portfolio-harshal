import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { App as AntApp, ConfigProvider, theme as antTheme } from "antd";

import useTheme from "./hooks/useTheme";
import Backdrop from "./components/Backdrop/Backdrop";
import CustomCursor from "./components/CustomCursor/CustomCursor";
import Preloader from "./components/Preloader/Preloader";
import Home from "./pages/Home/Home";

function App() {
  const { theme, toggleTheme } = useTheme();
  const [preloaderDone, setPreloaderDone] = useState(false);

  return (
    <ConfigProvider
      theme={{
        algorithm: theme === "light" ? antTheme.defaultAlgorithm : antTheme.darkAlgorithm,
        token: {
          colorPrimary: theme === "light" ? "#0d7a4e" : "#3ecf8e",
          fontFamily: "'Space Grotesk', system-ui, sans-serif",
          borderRadius: 10,
        },
      }}
    >
      <AntApp>
        <Preloader onDone={() => setPreloaderDone(true)} />
        <Backdrop />
        <CustomCursor />
        <a className="skipLink" href="#main">
          Skip to content
        </a>
        <Routes>
          <Route path="/" element={<Home theme={theme} toggleTheme={toggleTheme} preloaderDone={preloaderDone} />} />
        </Routes>
      </AntApp>
    </ConfigProvider>
  );
}

export default App;
