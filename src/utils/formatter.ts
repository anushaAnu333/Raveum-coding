import { ASSET_BASE } from '../constant/api';
import { Property, FormattedProperty } from '../types/property';

/**
 * Converts a numeric string to a formatted currency string
 * @param value - Numeric string (e.g., "4497000")
 * @param currency - Currency symbol (default: "$")
 * @returns Formatted currency string (e.g., "$4,497,000")
 */
export const formatCurrency = (value: string | number, currency: string = '$'): string => {
  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  
  if (isNaN(numValue)) {
    return `${currency}0`;
  }

  return `${currency}${numValue.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
};

/**
 * Converts a numeric string to a formatted number string (without currency symbol)
 * @param value - Numeric string (e.g., "4497000")
 * @returns Formatted number string (e.g., "4,497,000")
 */
export const formatNumber = (value: string | number): string => {
  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  
  if (isNaN(numValue)) {
    return '0';
  }

  return numValue.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
};

/**
 * Builds an absolute URL from a relative thumbnail path
 * @param thumbnail - Relative path (e.g., "public/cities/9d63a035-a831-4b4c-b64c-e5ffdb3ffa04.jpg")
 * @param placeholder - Optional placeholder image URL if thumbnail is invalid
 * @returns Absolute URL (e.g., "https://cdn.raveum.com/public/cities/...")
 */
export const buildImageUrl = (
  thumbnail: string | null | undefined,
  placeholder?: string
): string => {
  if (!thumbnail || thumbnail.trim() === '') {
    return placeholder || 'https://via.placeholder.com/400x300?text=No+Image';
  }

  const cleanPath = thumbnail.startsWith('/') ? thumbnail.slice(1) : thumbnail;
  
  if (thumbnail.startsWith('http://') || thumbnail.startsWith('https://')) {
    return thumbnail;
  }

  return `https://${ASSET_BASE}/${cleanPath}`;
};

/**
 * Formats a percentage value
 * @param value - Percentage string or number (e.g., "6.5" or 6.5)
 * @returns Formatted percentage string (e.g., "6.5%")
 */
export const formatPercentage = (value: string | number): string => {
  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  
  if (isNaN(numValue)) {
    return '0%';
  }

  return `${numValue}%`;
};

/**
 * Formats a property object with proper formatting for display
 * @param property - Property object to format
 * @returns Formatted property object with formatted string values for display
 */
export const formatProperty = (property: Property | null | undefined): FormattedProperty | null => {
    if (!property || typeof property !== 'object') {
        return null;
    }

    try {
        return {
            ...property,
            thumbnail: buildImageUrl(property.thumbnail),
            builtUpArea: formatNumber(property.builtUpArea || '0'),
            propertyPrice: formatCurrency(property.propertyPrice || '0'),
            sharePrice: formatCurrency(property.sharePrice || '0'),
            rentalYeild: formatPercentage(property.rentalYeild || '0'),
            capRatePercentage: formatPercentage(property.capRatePercentage || '0'),
            capRateValue: formatCurrency(property.capRateValue || '0'),
            irr: formatPercentage(property.irr || '0'),
            targetHoldPeriod: formatNumber(property.targetHoldPeriod || '0'),
            builtYear: formatNumber(property.builtYear || 0),
            numberOfShares: formatNumber(property.numberOfShares || 0),
            sharesAvailable: formatNumber(property.sharesAvailable || 0),
        };
    } catch (error) {
        console.error('Error formatting property:', error, property);
        return null;
    }
};