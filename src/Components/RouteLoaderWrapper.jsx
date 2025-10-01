import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Loader from '../Components/Loader';

function RouteLoaderWrapper({ children }) {
    const location = useLocation();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => setLoading(false), 800); // fake delay for smooth loader
        return () => clearTimeout(timer);
    }, [location]);

    return (
        <>
            {loading && <Loader />}
            {children}
        </>
    );
}

export default RouteLoaderWrapper;
