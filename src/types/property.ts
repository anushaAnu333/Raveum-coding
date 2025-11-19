export interface Property {
  _id: string;
  name: string;
  propertyType: string;
  address: string;
  thumbnail: string;
  propertyPrice: string;
  numberOfShares: number;
  sharesAvailable: number;
  sharePrice: string;
  rentalYeild: string;
  capRatePercentage: string;
  capRateValue: string;
  popular: boolean;
  grade: string;
  slug: string;
  irr: string;
  targetHoldPeriod: string;
  companyName: string;
  earlyAccess: boolean;
  availabilityStatus: string;
  IPOProperty: string;
  builtUpArea: string;
  builtYear: number;
}

export interface PropertyResponse {
    properties: Property[];
    totalPages: number;
    currentPage: number;
    totalRecords: number;
    result: number;
}

/**
 * Formatted property with display-ready string values
 * Numeric fields are formatted as strings for display purposes
 */
export interface FormattedProperty extends Omit<Property, 'builtYear' | 'numberOfShares' | 'sharesAvailable'> {
    builtYear: string;
    numberOfShares: string;
    sharesAvailable: string;
}