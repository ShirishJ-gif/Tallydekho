// src/Icons.js
import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
export const Icons = {
    // Navigation & Arrows
    Back: (size = 24, color = '#fff') => <Feather name="arrow-left" size={size} color={color} />,
    Forward: (size = 24, color = '#fff') => <Feather name="arrow-right" size={size} color={color} />,
    ArrowUp: (size = 24, color = '#fff') => <Feather name="arrow-up" size={size} color={color} />,
    ArrowDown: (size = 24, color = '#fff') => <Feather name="arrow-down" size={size} color={color} />,
    Expand: (size = 24, color = '#fff') => <Feather name="chevron-down" size={size} color={color} />,
    Collapse: (size = 24, color = '#fff') => <Feather name="chevron-up" size={size} color={color} />,
    Left: (size = 24, color = '#fff') => <Feather name="chevron-left" size={size} color={color} />,
    Phone: (size = 24, color = '#fff') => <Feather name="phone" size={size} color={color} />,
    Filter: (size = 24, color = '#fff') => <Feather name="filter" size={size} color={color} />,
    User: (size = 24, color = '#fff') => <Feather name="user" size={size} color={color} />,
    Globe: (size = 24, color = '#89839a') => <Feather name="globe" size={size} color={color} />,
    Close: (size = 24, color = '#89839a') => <Feather name="x" size={size} color={color} />,
    // Main Navigation Icons
    Home: (size = 24, color = '#fff') => <Ionicons name="home-outline" size={size} color={color} />,
    Settings: (size = 24, color = '#fff') => <Ionicons name="settings-outline" size={size} color={color} />,
    Profile: (size = 24, color = '#fff') => <FontAwesome name="user-circle-o" size={size} color={color} />,
    Search: (size = 24, color = '#fff') => <Feather name="search" size={size} color={color} />,

    // Card & Transactions
    Card: (size = 24, color = '#fff') => <MaterialIcons name="credit-card" size={size} color={color} />,
    Wallet: (size = 24, color = '#fff') => <Feather name="wallet" size={size} color={color} />,
    Transaction: (size = 24, color = '#fff') => <Ionicons name="swap-horizontal-outline" size={size} color={color} />,
    Analytics: (size = 24, color = '#fff') => <Ionicons name="analytics-outline" size={size} color={color} />,

    // Action Icons
    Add: (size = 24, color = '#fff') => <Feather name="plus-circle" size={size} color={color} />,
    Remove: (size = 24, color = '#fff') => <Feather name="minus-circle" size={size} color={color} />,
    Edit: (size = 24, color = '#fff') => <Feather name="edit" size={size} color={color} />,
    Delete: (size = 24, color = '#fff') => <Feather name="trash-2" size={size} color={color} />,

    // Notifications & Status
    Notification: (size = 24, color = '#fff') => <Ionicons name="notifications-outline" size={size} color={color} />,
    Success: (size = 24, color = '#28a745') => <Feather name="check-circle" size={size} color={color} />,
    Warning: (size = 24, color = '#ffc107') => <Feather name="alert-triangle" size={size} color={color} />,
    Error: (size = 24, color = '#dc3545') => <Feather name="x-circle" size={size} color={color} />,

    Check: (size = 24, color = '#008000') => <Icon name="check-circle" size={size} color={color} />,
    Profile: (size = 24, color = '#89839a') => <Icon name="account" size={size} color={color} />,


    // Social Media & Sharing
    Share: (size = 24, color = '#fff') => <Feather name="share-2" size={size} color={color} />,
    Facebook: (size = 24, color = '#1877F2') => <FontAwesome name="facebook" size={size} color={color} />,
    Twitter: (size = 24, color = '#1DA1F2') => <FontAwesome name="twitter" size={size} color={color} />,
    Instagram: (size = 24, color = '#C13584') => <FontAwesome name="instagram" size={size} color={color} />,
};


export const countries = [
    { code: "+1", name: "United States", flag: "🇺🇸", language: "English" },
    { code: "+91", name: "India", flag: "🇮🇳", language: "Hindi" },
    { code: "+44", name: "United Kingdom", flag: "🇬🇧", language: "English" },
    { code: "+61", name: "Australia", flag: "🇦🇺", language: "English" },
    { code: "+81", name: "Japan", flag: "🇯🇵", language: "Japanese" },
    { code: "+33", name: "France", flag: "🇫🇷", language: "French" },
    { code: "+49", name: "Germany", flag: "🇩🇪", language: "German" },
    { code: "+39", name: "Italy", flag: "🇮🇹", language: "Italian" },
    { code: "+7", name: "Russia", flag: "🇷🇺", language: "Russian" },
    { code: "+86", name: "China", flag: "🇨🇳", language: "Mandarin Chinese" },
    { code: "+82", name: "South Korea", flag: "🇰🇷", language: "Korean" },
    { code: "+34", name: "Spain", flag: "🇪🇸", language: "Spanish" },
    { code: "+55", name: "Brazil", flag: "🇧🇷", language: "Portuguese" },
    { code: "+62", name: "Indonesia", flag: "🇮🇩", language: "Indonesian" },
    { code: "+52", name: "Mexico", flag: "🇲🇽", language: "Spanish" },
    { code: "+27", name: "South Africa", flag: "🇿🇦", language: "Afrikaans" },
    { code: "+90", name: "Turkey", flag: "🇹🇷", language: "Turkish" },
    { code: "+31", name: "Netherlands", flag: "🇳🇱", language: "Dutch" },
    { code: "+47", name: "Norway", flag: "🇳🇴", language: "Norwegian" },
    { code: "+46", name: "Sweden", flag: "🇸🇪", language: "Swedish" },
    { code: "+41", name: "Switzerland", flag: "🇨🇭", language: "Italian" },
    { code: "+971", name: "United Arab Emirates", flag: "🇦🇪", language: "Arabic" },
    { code: "+965", name: "Kuwait", flag: "🇰🇼", language: "Arabic" },
    { code: "+966", name: "Saudi Arabia", flag: "🇸🇦", language: "Arabic" },
    { code: "+92", name: "Pakistan", flag: "🇵🇰", language: "Urdu" },
    { code: "+20", name: "Egypt", flag: "🇪🇬", language: "Arabic" },
    { code: "+66", name: "Thailand", flag: "🇹🇭", language: "Thai" },
    { code: "+63", name: "Philippines", flag: "🇵🇭", language: "Filipino" },
    { code: "+65", name: "Singapore", flag: "🇸🇬", language: "Malay" },
    { code: "+94", name: "Sri Lanka", flag: "🇱🇰", language: "Sinhala" },
    { code: "+60", name: "Malaysia", flag: "🇲🇾", language: "Malay" },
    { code: "+234", name: "Nigeria", flag: "🇳🇬", language: "English" },
    { code: "+233", name: "Ghana", flag: "🇬🇭", language: "English" },
    { code: "+254", name: "Kenya", flag: "🇰🇪", language: "Swahili" },
    { code: "+212", name: "Morocco", flag: "🇲🇦", language: "Arabic" },
    { code: "+591", name: "Bolivia", flag: "🇧🇴", language: "Spanish" },
    { code: "+595", name: "Paraguay", flag: "🇵🇾", language: "Spanish" },
    { code: "+598", name: "Uruguay", flag: "🇺🇾", language: "Spanish" },
    { code: "+351", name: "Portugal", flag: "🇵🇹", language: "Portuguese" },
    { code: "+48", name: "Poland", flag: "🇵🇱", language: "Polish" },
    { code: "+380", name: "Ukraine", flag: "🇺🇦", language: "Ukrainian" },
    { code: "+56", name: "Chile", flag: "🇨🇱", language: "Spanish" },
    { code: "+64", name: "New Zealand", flag: "🇳🇿", language: "Māori" },
    { code: "+505", name: "Nicaragua", flag: "🇳🇮", language: "Spanish" },
];

export const categoryColors = {
  Direct: '#3FA8D9',
  Indirect: '#F56359',
  'Online Sales': '#F9DC68',
  'In-Store Sales': '#A757E9',
  'B2B Orders': '#3FA8D9',
  'Seasonal Promotions': '#F56359',
  Purchases: '#FFC107',
  'Raw Materials': '#F9DC68',
  'Packaging Supplies': '#A757E9',
  Others: '#F59B59',
  'Inventory Restocking': '#3FA8D9',
  'Vendor Services': '#F56359',
};

 export const getStatusStyle = status => {
    switch (status) {
      case 'Paid':
        return {
          borderColor: '#16C47F',
          backgroundColor: '#E6FCF3',
          dotColor: '#16C47F',
          textColor: '#00C853',
          dotBorderColor: '#00A661',
        };
      case 'Unpaid':
        return {
          borderColor: '#DA3E29',
          backgroundColor: '#F6E6E4',
          dotColor: '#DA3E29',
          textColor: '#D32F2F',
          dotBorderColor: '#9E0200',
        };
      case 'Partial':
        return {
          borderColor: '#8639EB',
          backgroundColor: '#EDE6F8',
          dotColor: '#9043F5',
          textColor: '#9575CD',
          dotBorderColor: '#5E11C3',
        };
      case 'Pending':
        return {
          borderColor: '#FFB22C',
          backgroundColor: '#FFF7EA',
          dotColor: '#FFB22C',
          textColor: '#FFB22C',
          dotBorderColor: '#EB9E18',
        };
      default:
        return {};
    }
  };

  export const financialMetrics = [
    {
      label: 'Receivables',
      amount: '₹3,50,000',
      change: '▲ +2% vs last month',
      changeColor: '#11B996',
    },
    {
      label: 'Payments/Receipts',
      amount: '₹3,50,000',
      change: '▲ +2% vs last month',
      changeColor: '#11B996',
    },
    {
      label: 'Payables',
      amount: '₹5,61,500',
      change: '▼ -0.3% vs last month',
      changeColor: '#F56359',
    },
    {
      label: 'Bank Balances',
      amount: '₹4,70,000',
      change: '▲ +1% vs last month',
      changeColor: '#11B996',
    },
    {
      label: 'Cash in Hand',
      amount: '₹130.00',
      change: '▲ +3% vs last month',
      changeColor: '#11B996',
    },
    {
      label: 'Loans/ODs',
      amount: '₹1,62,500',
      change: '▼ -0.9% vs last month',
      changeColor: '#F56359',
    },
  ];

export const globalStyles = {
    textSemibold: (fontSize = 36) => ({
        fontFamily: 's',
        fontSize: fontSize,
    }),
    textRegular: (fontSize = 36) => ({
        fontFamily: 'SF-Pro-Display-Regular',
        fontSize: fontSize,
    }),
    textBold: (fontSize = 36) => ({
        fontFamily: 'SF-Pro-Display-Bold',
        fontSize: fontSize,
    }),
    textMedium: (fontSize = 36) => ({
        fontFamily: 'SF-Pro-Display-Medium',
        fontSize: fontSize,
    }),
    textRegularItalic: (fontSize = 14) => ({
        fontFamily: 'SF-Pro-Display-Regularitalic',
        fontSize: fontSize,
    }),
    textBoldItalic: (fontSize = 14) => ({
        fontFamily: 'SF-Pro-Display-Regularitalic',
        fontSize: fontSize,
    }),
    textSemiboldItalic: (fontSize = 14) => ({
        fontFamily: 'SF-Pro-Display-Regularitalic',
        fontSize: fontSize,
    }),
};