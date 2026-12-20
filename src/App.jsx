import { Route, BrowserRouter, Routes } from "react-router"
import Home from "./pages/Home"
import Work from "./pages/Work"
import NotFound from "./pages/NotFound"
import ScrollToTop from "./components/ScrollToTop"

const App = () => {
  return (
    <>
      <BrowserRouter>
        {/*<ScrollToTop />*/}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
