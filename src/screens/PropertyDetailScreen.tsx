import React, { useMemo } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useRoute, useNavigation, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useQueryClient } from "@tanstack/react-query";
import { Ionicons } from "@expo/vector-icons";
import { Property } from "../types/property";
import { formatProperty } from "../utils/formatter";
import { useFavorites } from "../context/FavoritesContext";

type RootStackParamList = {
  Home: undefined;
  PropertyDetail: { propertyId: string };
};

type PropertyDetailRouteProp = RouteProp<RootStackParamList, "PropertyDetail">;

type PropertyDetailNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "PropertyDetail"
>;

export const PropertyDetailScreen = () => {
  const route = useRoute<PropertyDetailRouteProp>();
  const navigation = useNavigation<PropertyDetailNavigationProp>();
  const queryClient = useQueryClient();
  const { toggleFavorite, isFavorite } = useFavorites();
  const [imageError, setImageError] = React.useState(false);

  const { propertyId } = route.params;

  const propertiesData = queryClient.getQueryData<{
    properties: Property[];
  }>(["properties"]);

  const property = useMemo(() => {
    if (!propertiesData?.properties) return null;
    return propertiesData.properties.find((p) => p._id === propertyId);
  }, [propertiesData, propertyId]);

  const formattedProperty = useMemo(() => {
    return property ? formatProperty(property) : null;
  }, [property]);

  const handleImageError = () => {
    setImageError(true);
  };

  const handleFavoritePress = () => {
    if (formattedProperty) {
      toggleFavorite(formattedProperty._id);
    }
  };

  if (!formattedProperty) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
        </View>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Property not found</Text>
        </View>
      </View>
    );
  }

  const isFavorited = isFavorite(formattedProperty._id);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleFavoritePress}
          style={styles.favoriteButton}
        >
          <Ionicons
            name={isFavorited ? "heart" : "heart-outline"}
            size={24}
            color={isFavorited ? "#FF3B30" : "#000"}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.imageContainer}>
        <Image
          source={{
            uri: imageError
              ? "https://via.placeholder.com/400x300?text=No+Image"
              : formattedProperty.thumbnail,
          }}
          style={styles.image}
          onError={handleImageError}
          resizeMode="cover"
        />

        <View style={styles.badgesContainer}>
          {formattedProperty.popular && (
            <View style={[styles.badge, styles.popularBadge]}>
              <Text style={styles.badgeText}>Popular</Text>
            </View>
          )}
          {formattedProperty.earlyAccess && (
            <View style={[styles.badge, styles.earlyAccessBadge]}>
              <Text style={styles.badgeText}>Early Access</Text>
            </View>
          )}
          {formattedProperty.grade && (
            <View style={[styles.badge, styles.gradeBadge]}>
              <Text style={styles.badgeText}>{formattedProperty.grade}</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.name}>{formattedProperty.name}</Text>
        <Text style={styles.propertyType}>{formattedProperty.propertyType}</Text>
        <Text style={styles.address}>{formattedProperty.address}</Text>

        <View style={styles.statusRow}>
          <View
            style={[
              styles.statusChip,
              formattedProperty.availabilityStatus.toLowerCase() === "soldout"
                ? styles.soldoutChip
                : styles.availableChip,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                formattedProperty.availabilityStatus.toLowerCase() === "soldout"
                  ? styles.soldoutText
                  : styles.availableText,
              ]}
            >
              {formattedProperty.availabilityStatus}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Property Price</Text>
          <Text style={styles.price}>{formattedProperty.propertyPrice}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Investment Details</Text>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Share Price</Text>
            <Text style={styles.detailValue}>
              {formattedProperty.sharePrice}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Number of Shares</Text>
            <Text style={styles.detailValue}>
              {formattedProperty.numberOfShares}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Shares Available</Text>
            <Text style={styles.detailValue}>
              {formattedProperty.sharesAvailable}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Financial Metrics</Text>
          <View style={styles.metricsGrid}>
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Cap Rate</Text>
              <Text style={styles.metricValue}>
                {formattedProperty.capRatePercentage}
              </Text>
              <Text style={styles.metricSubValue}>
                {formattedProperty.capRateValue}
              </Text>
            </View>
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Rental Yield</Text>
              <Text style={styles.metricValue}>
                {formattedProperty.rentalYeild}
              </Text>
            </View>
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>IRR</Text>
              <Text style={styles.metricValue}>
                {formattedProperty.irr}
              </Text>
            </View>
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Hold Period</Text>
              <Text style={styles.metricValue}>
                {formattedProperty.targetHoldPeriod} years
              </Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
    position: "relative",
    zIndex: 10,
  },
  backButton: {
    padding: 8,
  },
  favoriteButton: {
    padding: 8,
  },
  imageContainer: {
    position: "relative",
    width: "100%",
    height: 300,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  badgesContainer: {
    position: "absolute",
    top: 16,
    left: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  popularBadge: {
    backgroundColor: "#FF3B30",
  },
  earlyAccessBadge: {
    backgroundColor: "#007AFF",
  },
  gradeBadge: {
    backgroundColor: "#34C759",
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  content: {
    padding: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: "700",
    color: "#000000",
    marginBottom: 8,
  },
  propertyType: {
    fontSize: 16,
    color: "#666666",
    marginBottom: 8,
  },
  address: {
    fontSize: 16,
    color: "#999999",
    marginBottom: 16,
  },
  statusRow: {
    marginBottom: 24,
  },
  statusChip: {
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
  },
  availableChip: {
    backgroundColor: "#E8F5E9",
  },
  soldoutChip: {
    backgroundColor: "#FFEBEE",
  },
  statusText: {
    fontSize: 13,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  availableText: {
    color: "#2E7D32",
  },
  soldoutText: {
    color: "#C62828",
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#000000",
    marginBottom: 16,
  },
  price: {
    fontSize: 32,
    fontWeight: "700",
    color: "#000000",
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  detailLabel: {
    fontSize: 16,
    color: "#666666",
  },
  detailValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000000",
  },
  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  metricCard: {
    flex: 1,
    minWidth: "45%",
    backgroundColor: "#F8F8F8",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  metricLabel: {
    fontSize: 14,
    color: "#666666",
    marginBottom: 8,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: "700",
    color: "#000000",
    marginBottom: 4,
  },
  metricSubValue: {
    fontSize: 14,
    color: "#999999",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  errorText: {
    fontSize: 18,
    color: "#999999",
  },
});