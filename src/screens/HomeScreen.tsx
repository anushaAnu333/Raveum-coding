import { View, ScrollView, StyleSheet, FlatList, Text, TouchableOpacity } from "react-native";
import { useProperties } from "../hooks/useProperties";
import { PropertyCardSkeleton } from "../components/PropertyCardSkeleton";
import { ErrorBanner } from "../components/ErrorBanner";
import { useQueryClient } from "@tanstack/react-query";
import { formatProperty } from "../utils/formatter";
import { useMemo, useState, useEffect, useRef } from "react";
import { PropertyCard } from "../components/PropertyCard";
import { useFavorites } from "../context/FavoritesContext";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

type RootStackParamList = {
    Home: undefined;
    PropertyDetail: { propertyId: string };
};

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export const HomeScreen = () => {
    const { properties, isLoading, error } = useProperties();
    const { favoriteCount } = useFavorites();
    const queryClient = useQueryClient();
    const navigation = useNavigation<HomeScreenNavigationProp>();
    const [isBannerDismissed, setIsBannerDismissed] = useState(false);
    const flatListRef = useRef<FlatList<NonNullable<ReturnType<typeof formatProperty>>>>(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    
    const formattedProperties = useMemo(() => {
        return properties
            .map(item => formatProperty(item))
            .filter((item): item is NonNullable<typeof item> => item !== null);
    }, [properties]);

    const handleRetry = () => {
        setIsBannerDismissed(false);
        queryClient.invalidateQueries({ queryKey: ['properties'] });
    };

    const handleDismissBanner = () => {
        setIsBannerDismissed(true);
    };

    useEffect(() => {
        if (!error) {
            setIsBannerDismissed(false);
        }
    }, [error]);

    useEffect(() => {
        setCurrentIndex(0);
    }, [formattedProperties.length]);

    const handlePropertyPress = (propertyId: string) => {
        navigation.navigate('PropertyDetail', { propertyId });
    };

    const handleNext = () => {
        if (currentIndex < formattedProperties.length - 1) {
            const nextIndex = currentIndex + 1;
            setCurrentIndex(nextIndex);
            flatListRef.current?.scrollToIndex({
                index: nextIndex,
                animated: true,
            });
        }
    };

    const handlePrevious = () => {
        if (currentIndex > 0) {
            const prevIndex = currentIndex - 1;
            setCurrentIndex(prevIndex);
            flatListRef.current?.scrollToIndex({
                index: prevIndex,
                animated: true,
            });
        }
    };

    const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: Array<{ index: number | null }> }) => {
        if (viewableItems.length > 0 && viewableItems[0].index !== null) {
            setCurrentIndex(viewableItems[0].index);
        }
    }).current;

    const viewabilityConfig = useRef({
        itemVisiblePercentThreshold: 50,
    }).current;

    const renderPropertyCard = ({ item }: { item: NonNullable<ReturnType<typeof formatProperty>> }) => {
        return (
            <PropertyCard
                property={item}
                onPress={() => handlePropertyPress(item._id)}
            />
        );
    };

    if (isLoading) {
        return (
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Properties</Text>
                </View>
                <View style={styles.listContainer}>
                    <FlatList
                        data={[1, 2, 3, 4]}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        renderItem={() => <PropertyCardSkeleton />}
                        keyExtractor={(item) => item.toString()}
                        contentContainerStyle={styles.listContent}
                    />
                </View>
            </View>
        );
    }

    const showErrorBanner = error && !isBannerDismissed;

    return (
        <View style={styles.container}>
            {showErrorBanner && (
                <ErrorBanner 
                    message={error.message || 'Failed to load properties. Please try again.'}
                    onRetry={handleRetry}
                    onDismiss={handleDismissBanner}
                />
            )}
            
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Properties</Text>
                {favoriteCount > 0 && (
                    <View style={styles.favoriteCounter}>
                        <Text style={styles.favoriteCounterText}>{favoriteCount}</Text>
                    </View>
                )}
            </View>

            <View style={styles.listContainer}>
                <FlatList
                    ref={flatListRef}
                    data={formattedProperties}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    renderItem={renderPropertyCard}
                    accessibilityLabel="Property List"
                    keyExtractor={(item) => item._id}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    onViewableItemsChanged={onViewableItemsChanged}
                    viewabilityConfig={viewabilityConfig}
                    onScrollToIndexFailed={(info: { index: number; highestMeasuredFrameIndex: number; averageItemLength: number }) => {
                        const wait = new Promise(resolve => setTimeout(resolve, 500));
                        wait.then(() => {
                            flatListRef.current?.scrollToIndex({ index: info.index, animated: true });
                        });
                    }}
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyText}>No properties found</Text>
                        </View>
                    }
                />
                
                {formattedProperties.length > 0 && (
                    <View style={styles.navigationButtons}>
                        <TouchableOpacity
                            style={[
                                styles.navButton,
                                currentIndex === 0 && styles.navButtonDisabled
                            ]}
                            onPress={handlePrevious}
                            disabled={currentIndex === 0}
                            accessibilityLabel="Previous property"
                        >
                            <Ionicons 
                                name="chevron-back" 
                                size={24} 
                                color={currentIndex === 0 ? '#CCCCCC' : '#000000'} 
                            />
                        </TouchableOpacity>
                        
                        <Text style={styles.navigationText}>
                            {currentIndex + 1} / {formattedProperties.length}
                        </Text>
                        
                        <TouchableOpacity
                            style={[
                                styles.navButton,
                                currentIndex === formattedProperties.length - 1 && styles.navButtonDisabled
                            ]}
                            onPress={handleNext}
                            disabled={currentIndex === formattedProperties.length - 1}
                            accessibilityLabel="Next property"
                        >
                            <Ionicons 
                                name="chevron-forward" 
                                size={24} 
                                color={currentIndex === formattedProperties.length - 1 ? '#CCCCCC' : '#000000'} 
                            />
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    contentContainer: {
        padding: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#000000',
    },
    favoriteCounter: {
        backgroundColor: '#FF3B30',
        borderRadius: 12,
        minWidth: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 8,
    },
    favoriteCounterText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '600',
    },
    listContainer: {
        flex: 1,
    },
    listContent: {
        paddingVertical: 16,
    },
    navigationButtons: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 16,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#F0F0F0',
        gap: 20,
    },
    navButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#F5F5F5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    navButtonDisabled: {
        opacity: 0.4,
    },
    navigationText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#666666',
        minWidth: 60,
        textAlign: 'center',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 60,
    },
    emptyText: {
        fontSize: 16,
        color: '#999999',
    },
});