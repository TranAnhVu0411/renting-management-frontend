import { Suspense } from "react";
import { useRoutes } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import { routes } from "./routes.jsx";
import PageLoading from "./components/PageLoading.jsx";

function AppRoutes() {
    return useRoutes(routes);
}

function App() {
    return (
        <Suspense fallback={<PageLoading />}>
            <ToastContainer />
            <AppRoutes />
        </Suspense>
    );
}

export default App;
