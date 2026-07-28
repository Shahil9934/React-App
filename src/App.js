
import { Routes, Route, BrowserRouter } from 'react-router-dom'
import Home from './component/Home';
import Cart from './component/Cart';
import Navbar from './Navbar/Navbar';
import { Provider } from 'react-redux'
import store from './store/store';
const App = () => {
    return (
        <div>
            <Provider store={store}>
                <BrowserRouter>
                    <Navbar />
                    <Routes>
                        <Route path='/' element={<Home />}></Route>
                        <Route path='/cart' element={<Cart />}></Route>
                    </Routes>
                </BrowserRouter>
            </Provider>

        </div>
    )
}


export default App;