import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToHash = () => {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        // Handle normal page navigation (scroll to top)
        if (!hash) {
            window.scrollTo(0, 0);
            return;
        }

        // Handle hash navigation
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
            // Wait for elements to be rendered if it's a page transition
            setTimeout(() => {
                element.scrollIntoView({ behavior: 'smooth' });
            }, 0);
        }
    }, [pathname, hash]);

    return null;
};

export default ScrollToHash;
