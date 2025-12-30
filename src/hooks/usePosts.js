import { useState, useEffect } from 'react';
import { fetchPosts } from '../services/api';

export const usePosts = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadPosts();
    }, []);

    const loadPosts = async () => {
        try {
            setLoading(true);
            const data = await fetchPosts();
            setPosts(data);
            setError(null);
        } catch (err) {
            setError('Unable to fetch posts. Check your network connection.');
        } finally {
            setLoading(false);
        }
    };

    return { posts, loading, error, refetch: loadPosts };
};
