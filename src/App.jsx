import './App.css'
import { RouterProvider, Route, createBrowserRouter, createRoutesFromElements } from "react-router";
import HomePage from './pages/HomePage';
import MainLayout from './layouts/MainLayout';
import ExpenseTracker from './pages/ExpenseTracker';
import WeatherChecker from './pages/WeatherChecker';
import MoodJournal from './pages/MoodJournal';


function App() {
    const router = createBrowserRouter(
        createRoutesFromElements(
            <Route path="/" element={<MainLayout />}>
                <Route index element={<HomePage />} />
                <Route path="/expense-tracker" element={<ExpenseTracker />} />
                <Route path="/weather-checker" element={<WeatherChecker />} />
                <Route path="/mood-journal" element={<MoodJournal />} />
            </Route>)
    )
    return <RouterProvider router={router} />
}

export default App;
