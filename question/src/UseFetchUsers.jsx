// useFetchUsers.jsx
import { useEffect, useState } from 'react';

const useFetchUsers = (url) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const result = await response.json();

        // Simulate a 2-second delay
        setTimeout(() => {
          if (isMounted) {
            setData(result);
            setLoading(false);
          }
        }, 2000);
      } catch (err) {
        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [url]);

  return { data, loading, error };
};

export default useFetchUsers;
