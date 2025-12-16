// app/context/FavoritesContext.tsx - Favoriler Context'i (Doğru Yapı)

import React, { createContext, useContext, useState, useMemo, useCallback, ReactNode } from 'react';

// Tip tanımları
interface FavoritesContextType {
    favoriteIds: number[];
    toggleFavorite: (recipeId: number) => void;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

interface FavoritesProviderProps {
    children: ReactNode;
}

export const FavoritesProvider: React.FC<FavoritesProviderProps> = ({ children }) => {
    const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

    const toggleFavorite = useCallback((recipeId: number) => {
        setFavoriteIds(prevIds => {
            if (prevIds.includes(recipeId)) {
                return prevIds.filter(id => id !== recipeId);
            } else {
                return [...prevIds, recipeId];
            }
        });
    }, []);

    const contextValue = useMemo(() => ({
        favoriteIds,
        toggleFavorite,
    }), [favoriteIds, toggleFavorite]);

    return (
        <FavoritesContext.Provider value={contextValue}>
            {children}
        </FavoritesContext.Provider>
    );
};

// Hook (Hata Kontrolü burada yapılır)
export const useFavorites = () => {
    const context = useContext(FavoritesContext);
    if (context === undefined) {
        throw new Error('useFavorites must be used within a FavoritesProvider');
    }
    return context;
};