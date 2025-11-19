import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Shimmer } from './Shimmer';

export const PropertyCardSkeleton = () => {
  return (
    <View style={styles.container}>
      <Shimmer width="100%" height={200} borderRadius={8} />
      
      <View style={styles.content}>
        <Shimmer width="80%" height={24} borderRadius={4} style={styles.name} />
        
        <Shimmer width="40%" height={18} borderRadius={4} style={styles.propertyType} />
        
        <Shimmer width="90%" height={16} borderRadius={4} style={styles.address} />
        
        <View style={styles.detailsRow}>
          <Shimmer width="45%" height={20} borderRadius={4} />
          <Shimmer width="45%" height={20} borderRadius={4} />
        </View>
        
        <View style={styles.statsRow}>
          <Shimmer width="30%" height={16} borderRadius={4} />
          <Shimmer width="30%" height={16} borderRadius={4} />
          <Shimmer width="30%" height={16} borderRadius={4} />
        </View>
      </View>
    </View>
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
    width: 300,
  },
  content: {
    padding: 16,
  },
  name: {
    marginBottom: 8,
  },
  propertyType: {
    marginBottom: 8,
  },
  address: {
    marginBottom: 12,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

