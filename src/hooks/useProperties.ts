import { useQuery } from "@tanstack/react-query";
import { API_URL } from "../constant/api";
import { PropertyResponse } from "../types/property";


export const fetchProperties = async (): Promise<PropertyResponse> => {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify({}),
        });
        
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Failed to fetch properties: ${response.status} ${response.statusText}${errorText ? ` - ${errorText}` : ''}`);
        }
        
        const data = await response.json();
        
        if (!data || typeof data !== 'object') {
            throw new Error('Invalid response format from API');
        }
        
        if (!Array.isArray(data.properties)) {
            throw new Error('Response does not contain valid properties array');
        }
        
        return data;
    }
    catch (error) {
        console.error('Error fetching properties:', error);
        throw error;
    }
}


export const useProperties = () => {
    const { data, isLoading, error } = useQuery({
        queryKey: ['properties'],
        queryFn: fetchProperties,
        retry: 1,
    })
    return {
        properties: data?.properties || [],
        isLoading,
        error,
    }
}
