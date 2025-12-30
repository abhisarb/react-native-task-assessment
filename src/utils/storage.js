import AsyncStorage from '@react-native-async-storage/async-storage';

const SEARCH_KEY = 'SEARCH_HISTORY_KEY';

export const saveSearchTerm = async (term) => {
    try {
        console.log('💾 AsyncStorage: Saving term:', term);
        await AsyncStorage.setItem(SEARCH_KEY, term);
        console.log('💾 AsyncStorage: Save successful');
    } catch (e) {
        console.error('❌ AsyncStorage: Failed to save search term', e);
    }
};

export const getSearchTerm = async () => {
    try {
        console.log('📖 AsyncStorage: Reading saved term...');
        const value = await AsyncStorage.getItem(SEARCH_KEY);
        console.log('📖 AsyncStorage: Retrieved value:', value);
        return value || '';
    } catch (e) {
        console.error('❌ AsyncStorage: Failed to fetch search term', e);
        return '';
    }
};
