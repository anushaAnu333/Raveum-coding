import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { FormattedProperty } from '../types/property';
import { useFavorites } from '../context/FavoritesContext';
import { Ionicons } from '@expo/vector-icons';

interface PropertyCardProps {
  property: FormattedProperty | null;
  onPress?: () => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, onPress }) => {
  const { toggleFavorite, isFavorite } = useFavorites();
  const [imageError, setImageError] = React.useState(false);

  if (!property) {
    return null;
  }

  const handleImageError = () => {
    setImageError(true);
  };

  const handleFavoritePress = () => {
    toggleFavorite(property._id);
  };

  const isFavorited = isFavorite(property._id);

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.imageContainer}>
        <Image
          source={{
            uri: imageError
              ? 'https://via.placeholder.com/400x300?text=No+Image'
              : property.thumbnail,
          }}
          style={styles.image}
          onError={handleImageError}
          resizeMode="cover"
        />
        
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={handleFavoritePress}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons
            name={isFavorited ? 'heart' : 'heart-outline'}
            size={24}
            color={isFavorited ? '#FF3B30' : '#FFFFFF'}
          />
        </TouchableOpacity>

        <View style={styles.badgesContainer}>
          {property.popular && (
            <View style={[styles.badge, styles.popularBadge]}>
              <Text style={styles.badgeText}>Popular</Text>
            </View>
          )}
          {property.earlyAccess && (
            <View style={[styles.badge, styles.earlyAccessBadge]}>
              <Text style={styles.badgeText}>Early Access</Text>
            </View>
          )}
          {property.grade && (
            <View style={[styles.badge, styles.gradeBadge]}>
              <Text style={styles.badgeText}>{property.grade}</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={2}>
          {property.name}
        </Text>
        <Text style={styles.propertyType}>{property.propertyType}</Text>
        <Text style={styles.address} numberOfLines={1}>
          {property.address}
        </Text>

        <View style={styles.priceSection}>
          <Text style={styles.price}>{property.propertyPrice}</Text>
          <View style={styles.metricsRow}>
            <Text style={styles.metric}>
              Cap {property.capRatePercentage}
            </Text>
            <Text style={styles.metricSeparator}>•</Text>
            <Text style={styles.metric}>
              Yield {property.rentalYeild}
            </Text>
          </View>
        </View>

        <View style={styles.statusRow}>
          <View
            style={[
              styles.statusChip,
              property.availabilityStatus.toLowerCase() === 'soldout'
                ? styles.soldoutChip
                : styles.availableChip,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                property.availabilityStatus.toLowerCase() === 'soldout'
                  ? styles.soldoutText
                  : styles.availableText,
              ]}
            >
              {property.availabilityStatus}
            </Text>
          </View>
        </View>


        <View style={styles.builtFacts}>
          <Text style={styles.builtFact}>
            Built {property.builtYear} • {property.builtUpArea} sq ft
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    marginHorizontal: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    height: 400,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 200,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  badgesContainer: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  popularBadge: {
    backgroundColor: '#FF3B30',
  },
  earlyAccessBadge: {
    backgroundColor: '#007AFF',
  },
  gradeBadge: {
    backgroundColor: '#34C759',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    padding: 16,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  propertyType: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 4,
  },
  address: {
    fontSize: 14,
    color: '#999999',
    marginBottom: 12,
  },
  priceSection: {
    marginBottom: 12,
  },
  price: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 4,
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metric: {
    fontSize: 14,
    color: '#666666',
  },
  metricSeparator: {
    fontSize: 14,
    color: '#CCCCCC',
    marginHorizontal: 8,
  },
  statusRow: {
    marginBottom: 12,
  },
  statusChip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  availableChip: {
    backgroundColor: '#E8F5E9',
  },
  soldoutChip: {
    backgroundColor: '#FFEBEE',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  availableText: {
    color: '#2E7D32',
  },
  soldoutText: {
    color: '#C62828',
  },
  builtFacts: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  builtFact: {
    fontSize: 13,
    color: '#666666',
  },
});
