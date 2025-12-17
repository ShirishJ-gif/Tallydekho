import {StyleSheet} from 'react-native';
import Colors from '../../../utils/Colors';


const QuotationStyles = StyleSheet.create({
  // Common container styles
  container: {
    backgroundColor: Colors.white,
    padding: 12,
    borderRadius: 10,
    marginTop: 8,
  },
  containerWithFlex: {
    padding: 10,
    backgroundColor: '#fff',
    flex: 1,
    marginTop: 10,
  },
  scrollContainer: {
    marginTop: 10,
    padding: 10,
    backgroundColor: '#fff',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },

  // Common scroll content styles
  scrollContent: {
    padding: 8,
    paddingBottom: 10,
    backgroundColor: Colors.backgroundColorPrimary,
  },

  // Common header styles
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  headerContainer: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },

  // Common field styles
  field: {
    marginBottom: 16,
  },

  // Common label styles
  label: {
    fontSize: 12,
    marginBottom: 4,
    fontWeight: '400',
    color: Colors.secondaryText,
  },
  label14: {
    fontSize: 14,
    marginBottom: 4,
    fontWeight: '400',
    color: Colors.secondaryText,
  },

  // Common title styles
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 5,
    color: '#333',
  },
  title16: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
    color: '#494D58',
  },
  titleBold: {
    fontWeight: 'bold',
    fontSize: 16,
  },

  // Common subtitle styles
  subtitle: {
    fontSize: 14,
    color: '#999',
    marginBottom: 15,
  },
  subtitle13: {
    fontSize: 13,
    color: '#8F939E',
    marginBottom: 15,
  },
  subtitleNew: {
    fontSize: 13,
    color: '#8F939E',
    marginBottom: 8,
  },

  // Common input styles
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    padding: 10,
    backgroundColor: Colors.white,
    color: Colors.primaryText,
    paddingVertical: 12,
  },
  inputBox: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 14,
    backgroundColor: '#fff',
    fontSize: 14,
  },

  // Common row container styles
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  halfField: {
    flex: 1,
    marginRight: 8,
  },

  // Common search container styles
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    paddingVertical: 1,
  },
  input1: {
    flex: 1,
    height: 40,
    color: '#000',
  },

  // Common result item styles
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginTop: 6,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  resultText: {
    fontSize: 14,
    color: '#333',
  },
  noResult: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    marginTop: 10,
  },

  // Common card container styles
  cardContainer: {
    backgroundColor: Colors.white,
    borderRadius: 10,
  },
  cardContainerWithPadding: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  // Common card styles
  stockCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 10,
  },
  logisticsCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 10,
  },
  termBox: {
    backgroundColor: '#fff',
    padding: 14,
    marginBottom: 10,
    borderRadius: 12,
    borderColor: Colors.border,
    borderWidth: 1,
  },

  // Common heading styles
  heading: {
    fontWeight: '600',
    fontSize: 16,
    marginBottom: 12,
  },

  // Common row styles
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 8,
    marginLeft: 20,
    paddingVertical: 6,
  },
  rowWithBorder: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },

  // Common text with icon styles
  textWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 6,
  },
  icon12: {
    marginRight: 12,
  },

  // Common divider styles
  verticalDivider: {
    width: 1,
    height: '100%',
    backgroundColor: '#ccc',
    marginHorizontal: 8,
  },

  // Common text styles
  boldText: {
    fontWeight: '600',
    fontSize: 12,
  },
  boldText14: {
    fontWeight: '600',
    fontSize: 14,
  },
  termText: {
    fontSize: 14,
    color: '#333',
  },

  // Common details row styles
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  logisticsRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },

  // Common detail item styles
  detailItem: {
    alignItems: 'center',
    marginHorizontal: 5,
  },
  detailItemFlex: {
    flex: 1,
    alignItems: 'flex-start',
  },

  // Common label text styles
  labelText: {
    fontSize: 14,
    color: '#8F939E',
    marginBottom: 4,
  },

  // Common value text styles
  valueText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#494D58',
  },

  // Common subtotal row styles
  subtotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    backgroundColor: '#F7F9FC',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 8,
  },
  subtotalText: {
    fontSize: 14,
    fontWeight: '400',
    color: '#8F939E',
  },
  amountText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#16C47F',
  },
  amountText20: {
    color: '#16C47F',
    fontWeight: 'bold',
    fontSize: 20,
    marginLeft: 5,
  },

  // Common inner card styles
  innerCard: {
    backgroundColor: '#f4f6fa',
    paddingVertical: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardText: {
    fontSize: 16,
    fontWeight: '500',
  },

  // Common section header styles
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#494D58',
  },

  // Common dropdown styles
  dropdownContainer: {
    marginBottom: 10,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownText: {
    marginLeft: 2,
    fontSize: 14,
    color: '#494D58',
    flex: 1,
  },
  dropdownList: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    marginTop: 4,
    paddingVertical: 8,
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dropdownItemText: {
    fontSize: 14,
    color: '#494D58',
    marginLeft: 8,
  },

  // Common summary styles
  totalAmountContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderColor: Colors.border,
    bottomborderWidth: 1,
    borderColor: '#F0EFF4',
  },
  innerContainer: {
    backgroundColor: '#F7F9FC',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrowIcon: {
    marginLeft: 6,
  },
  textGray: {
    color: '#8A8A8E',
    fontSize: 14,
  },
  detailsContainer: {
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    padding: 6,
  },
  amount: {
    color: Colors.black,
    fontSize: 14,
    fontWeight: 'bold',
  },

  // Common remarks styles
  remarks: {
    marginTop: 4,
    fontSize: 13,
    color: '#8F939E',
    marginLeft: 12,
    paddingBottom: 20,
  },

  // Common margin styles
  marginTop1: {
    marginTop: 1,
  },
  marginTop10: {
    marginTop: 10,
  },
  marginTop12: {
    marginTop: 12,
  },
  marginRight8: {
    marginRight: 8,
  },
});

export default QuotationStyles;


