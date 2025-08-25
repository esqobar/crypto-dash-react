import {useEffect, useState} from "react";
import {Route, Routes} from "react-router";
import HomePage from "./pages/home.jsx";
import AboutPage from "./pages/about.jsx";
import Header from "./components/Header.jsx";
import NotFoundPage from "./pages/not-found.jsx";
import CoinDetailsPage from "./pages/coin-details.jsx";

const API_URL = import.meta.env.VITE_COINS_API_URL;

function App() {

    const [coins, setCoins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [limit, setLimit] = useState(10);
    const [filter, setFilter] = useState('');
    const [sortBy, setSortBy] = useState('market_cap_desc');

    useEffect(() => {
        const fetchCoins = async () => {
            try {
                const response = await fetch(`${API_URL}&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`);
                if (!response.ok) throw Error('Failed to fetch coins data.');
                const data = await response.json();
                console.log(data);
                setCoins(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchCoins()

        // fetch(API_URL)
        //     .then((res) => {
        //         if(!res.ok) throw new Error("Failed to fetch coins data.");
        //         return res.json();
        //     })
        //     .then((data) => {
        //         console.log(data);
        //         setCoins(data);
        //         setLoading(false);
        //     })
        //     .catch((err) => {
        //         setError(err.message);
        //         setLoading(false);
        //     })
    }, [limit])



  return (
      <>
          <Header />
          <Routes>
              <Route path='/' element={<HomePage
                  coins={coins}
                  filter={filter} setFilter={setFilter}
                  limit={limit} setLimit={setLimit}
                  sortBy={sortBy} setSortBy={setSortBy}
                  loading={loading}
                  error={error}
              />} />
              <Route path='/about' element={<AboutPage />} />
              <Route path='/coin/:id' element={<CoinDetailsPage />} />

              <Route path='*' element={<NotFoundPage />} />
          </Routes>
      </>
  )
}

export default App
