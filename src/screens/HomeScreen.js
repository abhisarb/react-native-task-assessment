/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useMemo } from 'react';
import { View, TextInput, FlatList, ActivityIndicator, Text, StyleSheet, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AnimatedBackground from '../components/AnimatedBackground';
import { usePosts } from '../hooks/usePosts';
import PostCard from '../components/PostCard';
import SkeletonPost from '../components/SkeletonPost';
import { saveSearchTerm, getSearchTerm } from '../utils/storage';
import { useFonts, Poppins_400Regular, Poppins_600SemiBold, Poppins_700Bold } from '@expo-google-fonts/poppins';

import { useRouter } from 'expo-router';

const HomeScreen = () => {
    const { posts, loading, error, refetch } = usePosts();
    const [search, setSearch] = useState('');
    const [translateMode, setTranslateMode] = useState(false);
    const router = useRouter();

    let [fontsLoaded] = useFonts({
        Poppins_400Regular,
        Poppins_600SemiBold,
        Poppins_700Bold,
    });

    // Load saved search on mount
    useEffect(() => {
        const loadSavedSearch = async () => {
            try {
                console.log('🔍 Loading saved search...');
                const saved = await getSearchTerm();
                console.log('🔍 Saved search retrieved:', saved);

                if (saved) {
                    // Add slight delay to ensure component is ready
                    setTimeout(() => {
                        setSearch(saved);
                        console.log('🔍 Search state updated to:', saved);
                    }, 100);
                } else {
                    console.log('🔍 No saved search found');
                }
            } catch (error) {
                console.error('🔍 Error loading saved search:', error);
            }
        };

        // Wait for fonts to load before restoring search
        if (fontsLoaded) {
            loadSavedSearch();
        }
    }, [fontsLoaded]);

    // Filter posts
    const filteredPosts = useMemo(() => {
        if (!search) return posts;
        return posts.filter(post =>
            post.title.toLowerCase().includes(search.toLowerCase())
        );
    }, [posts, search]);

    // Handle search text change
    const handleSearch = (text) => {
        console.log('💾 Saving search term:', text);
        setSearch(text);
        saveSearchTerm(text);
    };

    const renderItem = ({ item }) => (
        <PostCard
            title={item.title}
            body={item.body}
            onPress={() => router.push({
                pathname: `/post/${item.id}`,
                params: { title: item.title, body: item.body }
            })}
        />
    );

    const renderEmpty = () => {
        if (loading) return null; // handled by ActivityIndicator
        if (error) return null; // handled by error container
        return <Text style={styles.emptyText}>No posts found.</Text>;
    };

    if (loading && !posts.length || !fontsLoaded) {
        return (
            <SafeAreaView style={styles.container} edges={[]}>
                <AnimatedBackground style={styles.gradient}>
                    <View style={styles.header}>
                        <Text style={styles.headerTitle}>Post Explorer</Text>
                    </View>
                    <View style={styles.searchContainer}>
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search posts..."
                            value={search}
                            editable={false}
                        />
                    </View>
                    <View style={styles.listContent}>
                        {[1, 2, 3, 4, 5, 6].map((key) => <SkeletonPost key={key} />)}
                    </View>
                </AnimatedBackground>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={[]}>
            <AnimatedBackground style={styles.gradient}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Post Explorer</Text>
                </View>
                <View style={styles.searchContainer}>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search posts..."
                        value={search}
                        onChangeText={handleSearch}
                        autoCapitalize="none"
                        autoCorrect={false}
                    />
                </View>

                {error && (
                    <View style={styles.errorContainer}>
                        <Text style={styles.errorText}>{error}</Text>
                    </View>
                )}

                <FlatList
                    data={filteredPosts}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={renderItem}
                    style={styles.list}
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={renderEmpty}
                    refreshing={loading}
                    onRefresh={refetch}
                />
            </AnimatedBackground>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    gradient: {
        flex: 1,
    },
    list: {
        backgroundColor: 'transparent',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    searchContainer: {
        padding: 16,
        backgroundColor: 'transparent',
        borderBottomWidth: 0,
    },
    header: {
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 12 : 48,
        paddingBottom: 16,
        backgroundColor: 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(224, 224, 224, 0.5)',
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '800',
        fontFamily: 'Poppins_700Bold',
        color: '#6366f1',
        letterSpacing: 1,
        textShadowColor: 'rgba(99, 102, 241, 0.3)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 4,
    },
    searchInput: {
        height: 48,
        borderColor: 'rgba(99, 102, 241, 0.3)',
        borderWidth: 2,
        borderRadius: 12,
        paddingHorizontal: 16,
        backgroundColor: 'rgba(255, 255, 255, 0.6)',
        fontFamily: 'Poppins_400Regular',
        fontSize: 15,
        color: '#333',
    },
    listContent: {
        paddingBottom: 20,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 20,
        fontSize: 16,
        color: '#666',
    },
    errorContainer: {
        padding: 10,
        backgroundColor: '#ffebee',
        alignItems: 'center'
    },
    errorText: {
        color: 'red',
        textAlign: 'center',
    },
});

export default HomeScreen;
