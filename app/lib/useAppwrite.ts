import { useCallback, useEffect, useState } from "react";
import { Alert } from "react-native";

/**
 * Custom hook for managing Appwrite API calls with loading states, error handling, and data management.
 * This hook provides a consistent interface for making asynchronous API calls and managing their lifecycle.
 */

/**
 * Interface defining the options/configuration for the useAppwrite hook
 * @template T - The type of data returned by the API function
 * @template P - The type of parameters accepted by the API function (must be a record of string/number key-value pairs)
 */
interface UseAppwriteOptions<T, P extends Record<string, string | number>> {
  /** The API function to call - must return a Promise of type T */
  fn: (params: P) => Promise<T>;
  /** Optional parameters to pass to the API function on initial load */
  params?: P;
  /** If true, skips the initial API call on component mount */
  skip?: boolean;
}

/**
 * Interface defining what the useAppwrite hook returns
 * @template T - The type of data returned by the API function
 * @template P - The type of parameters accepted by the API function
 */
interface UseAppwriteReturn<T, P> {
  /** The data returned from the API call, null if no data or error occurred */
  data: T | null;
  /** Boolean indicating if an API call is currently in progress */
  loading: boolean;
  /** Error message if the API call failed, null if successful */
  error: string | null;
  /** Function to manually trigger a new API call with optional new parameters */
  refetch: (newParams: P) => Promise<void>;
}

/**
 * Custom React hook for managing Appwrite API calls
 * 
 * FLOW OF LOGIC:
 * 1. Hook initializes with initial state (data: null, loading: !skip, error: null)
 * 2. If skip is false, automatically calls the API function on component mount
 * 3. Provides refetch function for manual API calls
 * 4. Manages loading states and error handling automatically
 * 
 * @template T - The type of data returned by the API function
 * @template P - The type of parameters accepted by the API function
 * @param options - Configuration object containing the API function and options
 * @returns Object with data, loading state, error state, and refetch function
 */
export const useAppwrite = <T, P extends Record<string, string | number>>({
  fn,
  params = {} as P,
  skip = false,
}: UseAppwriteOptions<T, P>): UseAppwriteReturn<T, P> => {
  // State management for the hook
  const [data, setData] = useState<T | null>(null);        // Stores the API response data
  const [loading, setLoading] = useState(!skip);           // Loading state - true initially unless skip is true
  const [error, setError] = useState<string | null>(null); // Stores any error messages

  /**
   * Internal function to fetch data from the API
   * Uses useCallback to prevent unnecessary re-renders and infinite loops
   * 
   * @param fetchParams - Parameters to pass to the API function
   */
  const fetchData = useCallback(
    async (fetchParams: P) => {
      // Set loading state to true and clear any previous errors
      setLoading(true);
      setError(null);

      try {
        // Call the provided API function with the given parameters
        const result = await fn(fetchParams);
        // Store the successful result in state
        setData(result);
      } catch (err: unknown) {
        // Handle errors - extract error message or use generic message
        const errorMessage =
          err instanceof Error ? err.message : "An unknown error occurred";
        // Store error in state
        setError(errorMessage);
        // Show error alert to user (React Native specific)
        Alert.alert("Error", errorMessage);
      } finally {
        // Always set loading to false, regardless of success or failure
        setLoading(false);
      }
    },
    [fn] // Dependency array - only recreate function if 'fn' changes
  );

  /**
   * Effect hook that runs on component mount
   * Automatically fetches data if skip is false
   */
  useEffect(() => {
    if (!skip) {
      // If not skipping, fetch data with initial parameters
      fetchData(params);
    }
  }, []); // Empty dependency array means this runs only once on mount

  /**
   * Function to manually trigger a new API call
   * Useful for refreshing data or calling API with new parameters
   * 
   * @param newParams - New parameters to pass to the API function
   */
  const refetch = async (newParams: P) => await fetchData(newParams);

  // Return the hook's interface - data, loading state, error state, and refetch function
  return { data, loading, error, refetch };
};