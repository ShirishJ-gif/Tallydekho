// import {createContext, useEffect, useState} from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import apiService from '../components/api/ApiServces';
// import {Alert} from 'react-native';

// const defaultValues = {
//   companies: [],
//   loading: false,
//   error: null,
//   selectedGuid: null,
//   selectedCompany: null,
//   saveGuid: () => {},
//   setSelectedCompany: () => {},
//   setSelectedFY: () => {},
//   fetchCompaniesData: () => {},
// };

// const AuthContext = createContext(defaultValues);

// const AuthProvider = ({children}) => {
//   const [companies, setCompanies] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [selectedGuid, setSelectedGuid] = useState(null);
//   const [selectedCompany, setSelectedCompany] = useState(null);
//   const [selectedFY, setSelectedFY] = useState(null);

//   useEffect(() => {
//     loadSavedGuid();
//   }, []);

//   useEffect(() => {
//     if (companies.length > 0 && selectedGuid) {
//       const found = companies.find(c => c.id === selectedGuid);
//       if (found) setSelectedCompany(found);
//     }
//   }, [companies, selectedGuid]);

//   const loadSavedGuid = async () => {
//     try {
//       const storedGuid = await AsyncStorage.getItem('SELECTED_GUID');
//       if (storedGuid) {
//         setSelectedGuid(storedGuid);
//       }
//     } catch (err) {
//       console.error('Error loading saved GUID:', err);
//     }
//   };

//   const saveGuid = async guid => {
//     try {
//       setSelectedGuid(guid);
//       await AsyncStorage.setItem('SELECTED_GUID', guid);

//       const company = companies.find(c => c.id === guid);
//       if (company) setSelectedCompany(company);
//     } catch (err) {
//       console.error('Error saving GUID:', err);
//     }
//   };

//   const fetchCompaniesData = async () => {
//     try {
//       setLoading(true);
//       setError(null);

//       const data = await apiService.fetchCompanies();

//       if (data?.status && data?.data?.companies) {
//         const formattedCompanies = data.data.companies.map(company => ({
//           id: company.guid,
//           name: company.name,
//           years: company.years,
//         }));

//         setCompanies(formattedCompanies);
//       } else {
//         setError('No companies found');
//       }
//     } catch (err) {
//       console.error('Error fetching companies:', err);
//       Alert.alert('Error', err.message || 'Failed to load companies');
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const values = {
//     companies,
//     loading,
//     error,
//     selectedGuid,
//     selectedCompany,
//     saveGuid,
//     setSelectedCompany,
//     selectedFY,
//     setSelectedFY,
//     fetchCompaniesData,
//   };

//   return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>;
// };

// export {AuthProvider, AuthContext};


import {createContext, useEffect, useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiService from '../services/api/apiService';
import {Logger} from '../services/utils/logger';
import {Alert} from 'react-native';

const defaultValues = {
  companies: [],
  setCompanies: () => {},
  loading: false,
  error: null,
  selectedGuid: null,
  selectedCompany: null,
  saveGuid: () => {},
  setSelectedCompany: () => {},
  setSelectedFY: () => {},
  fetchCompaniesData: () => {},
};

const AuthContext = createContext(defaultValues);

const AuthProvider = ({children}) => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedGuid, setSelectedGuid] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [selectedFY, setSelectedFY] = useState(null);

  // useEffect(() => {
  //   const initialize = async () => {
  //     await loadSavedGuid();
  //     // ✅ Check if token exists, if yes load companies from cache
  //     const authToken = await AsyncStorage.getItem('authToken');
  //     if (authToken) {
  //       console.log('🔐 Auth token found, loading cached companies...');
  //       await loadCachedCompanies();
  //     }
  //   };
  //   initialize();
  // }, []);

  useEffect(() => {
    const initialize = async () => {
      await loadSavedGuid();
      const authToken = await AsyncStorage.getItem('authToken');

      if (authToken) {
        await loadCachedCompanies();
        // ✅ If no cached companies → fetch from server
        const hasFetched = await AsyncStorage.getItem('hasFetchedCompanies');
        if (!hasFetched) {
          Logger.info('AuthContext: Fetching companies on initialization');
          // Fetch in background, don't block initialization
          fetchCompaniesData().catch(err => {
            Logger.error('AuthContext: Failed to fetch companies on init', err);
          });
        }
      }
    };
    initialize();
  }, []);


  useEffect(() => {
    if (companies.length > 0 && selectedGuid) {
      const found = companies.find(c => c.id === selectedGuid);
      if (found) setSelectedCompany(found);
    }
  }, [companies, selectedGuid]);

  const loadSavedGuid = async () => {
    try {
      const storedGuid = await AsyncStorage.getItem('SELECTED_GUID');
      if (storedGuid) {
        Logger.debug('Saved GUID loaded', {guid: storedGuid});
        setSelectedGuid(storedGuid);
      }
    } catch (err) {
      Logger.error('Failed to load saved GUID', err);
    }
  };

  const loadCachedCompanies = async () => {
    try {
      // ✅ Check if device is paired before loading cache
      const isPaired = await AsyncStorage.getItem('isPaired');
      if (isPaired !== 'true') {
        Logger.debug('Device not paired - skipping cache load');
        setCompanies([]);
        return;
      }

      Logger.debug('Loading companies from cache');
      const cachedCompanies = await AsyncStorage.getItem('cachedCompanies');
      if (cachedCompanies) {
        const parsed = JSON.parse(cachedCompanies);
        Logger.info('Cached companies loaded', {count: parsed.length});
        setCompanies(parsed);
      } else {
        Logger.debug('No cached companies found');
      }
    } catch (err) {
      Logger.error('Failed to load cached companies', err);
    }
  };

  const saveGuid = async guid => {
    try {
      setSelectedGuid(guid);
      await AsyncStorage.setItem('SELECTED_GUID', guid);
      Logger.info('GUID saved', {guid});

      const company = companies.find(c => c.id === guid);
      if (company) {
        setSelectedCompany(company);
        // Prefetch common data for better UX
        apiService.prefetchCommonData(guid).catch(err => {
          Logger.warn('Prefetch failed', err);
        });
      }
    } catch (err) {
      Logger.error('Failed to save GUID', err);
    }
  };

  const fetchCompaniesData = async options => {
    const normalizedOptions =
      typeof options === 'boolean'
        ? {force: options}
        : options && typeof options === 'object'
        ? options
        : {};
    const {force = false} = normalizedOptions;

    try {
      // ✅ Check if device is paired before using cache
      const isPaired = await AsyncStorage.getItem('isPaired');
      if (isPaired !== 'true') {
        Logger.debug('Device not paired - clearing companies and skipping fetch');
        setCompanies([]);
        setError('No companies found');
        await AsyncStorage.removeItem('cachedCompanies');
        await AsyncStorage.removeItem('hasFetchedCompanies');
        return;
      }

      // ✅ Prevent duplicate fetching unless forced
      const hasFetched = await AsyncStorage.getItem('hasFetchedCompanies');
      if (!force && hasFetched === 'true' && companies.length > 0) {
        Logger.debug('Companies already fetched, using cache');
        return;
      }

      setLoading(true);
      setError(null);

      Logger.info('Fetching companies from API', {force});
      const data = await apiService.fetchCompanies({forceRefresh: force});

      if (data?.status && data?.data?.companies) {
        const formattedCompanies = data.data.companies.map(company => ({
          id: company.guid,
          name: company.name,
          years: company.years,
        }));

        setCompanies(formattedCompanies);

        await AsyncStorage.setItem(
          'cachedCompanies',
          JSON.stringify(formattedCompanies),
        );

        // ✅ Save flag
        await AsyncStorage.setItem('hasFetchedCompanies', 'true');

        Logger.info('Companies fetched and cached successfully', {
          count: formattedCompanies.length,
        });
      } else {
        setError('No companies found');
      }
    } catch (err) {
      Logger.error('Failed to fetch companies', err);
      // Better error handling with new API service
      const errorMessage = err.isNetworkError 
        ? 'Network connection failed. Please check your internet.'
        : err.message || 'Failed to load companies';
      Alert.alert('Error', errorMessage);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const values = {
    companies,
    setCompanies,
    loading,
    error,
    selectedGuid,
    selectedCompany,
    saveGuid,
    setSelectedCompany,
    selectedFY,
    setSelectedFY,
    fetchCompaniesData,
  };

  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>;
};

export {AuthProvider, AuthContext};