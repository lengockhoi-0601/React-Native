
import {
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';

// ==========================================
// EXPEDITION PRO V2 - DESIGN SYSTEM
// ==========================================

export const COLORS = {
  background: '#F3F1E8',
  surface: '#FFFEF9',
  forest: '#243D32',
  forestLight: '#354F40',
  moss: '#648263',
  sage: '#DDE5D3',
  cream: '#F5F4E8',
  lime: '#C9D6A7',
  orange: '#B85D31',
  white: '#FFFFFF',
  muted: '#68755F',
  border: '#DDDCCE',
  text: '#243D32',
  red: '#A33D36',
};

export default StyleSheet.create({
  // ==========================================
  // LAYOUT
  // ==========================================

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === 'android'
      ? StatusBar.currentHeight || 0
      : 0,
  },

  shell: {
    flex: 1,
    width: '100%',
    maxWidth: 580,
    alignSelf: 'center',
  },

  content: {
    paddingHorizontal: 20,
    paddingBottom: 26,
    gap: 16,
  },

  // ==========================================
  // HEADER
  // ==========================================

  header: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 23,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },

  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flexShrink: 1,
  },

  logo: {
    width: 47,
    height: 47,
    borderRadius: 14,
    backgroundColor: COLORS.forest,
    alignItems: 'center',
    justifyContent: 'center',
  },

  brandName: {
    fontSize: 19,
    color: COLORS.forest,
    fontWeight: '900',
    letterSpacing: 0.3,
  },

  brandSubtitle: {
    fontSize: 9,
    color: COLORS.muted,
    fontWeight: '700',
    letterSpacing: 2,
    marginTop: 4,
  },

  gpsBadge: {
    backgroundColor: COLORS.sage,
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  gpsDenied: {
    backgroundColor: '#F5DEDA',
  },

  gpsDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: COLORS.moss,
  },

  gpsText: {
    fontWeight: '800',
    color: COLORS.forest,
    fontSize: 10,
  },

  // ==========================================
  // TYPOGRAPHY
  // ==========================================

  titleGroup: {
    gap: 6,
  },

  title: {
    fontSize: 29,
    fontWeight: '900',
    color: COLORS.forest,
    letterSpacing: -1,
    lineHeight: 36,
  },

  description: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 21,
  },

  caption: {
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 17,
  },

  // ==========================================
  // JOURNEY CARD
  // ==========================================

  journeyCard: {
    backgroundColor: COLORS.forest,
    borderRadius: 24,
    padding: 18,
    gap: 13,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#405D48',
    shadowColor: '#243D32',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 4,
  },

  heroLabel: {
    color: COLORS.lime,
    letterSpacing: 1.1,
    fontWeight: '800',
    fontSize: 10,
  },

  statusBadge: {
    backgroundColor: COLORS.forestLight,
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 9,
  },

  statusText: {
    fontSize: 10,
    color: COLORS.lime,
    fontWeight: '800',
  },

  distanceArea: {
    height: 112,
    justifyContent: 'center',
    position: 'relative',
  },

  distance: {
    color: COLORS.cream,
    fontSize: 54,
    fontWeight: '900',
    letterSpacing: -2.5,
    marginRight: 107,
    fontVariant: ['tabular-nums'],
  },

  heroDivider: {
    height: 1,
    backgroundColor: '#59715C',
  },

  // ==========================================
  // TOPOGRAPHY
  // ==========================================

  topography: {
    width: 140,
    height: 120,
    position: 'absolute',
    right: -8,
    top: -2,
    justifyContent: 'center',
    alignItems: 'center',
  },

  contour: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: '#658269',
    opacity: 0.65,
  },

  compass: {
    width: 41,
    height: 41,
    borderRadius: 22,
    borderColor: COLORS.lime,
    borderWidth: 1,
    backgroundColor: COLORS.forestLight,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ==========================================
  // METRIC
  // ==========================================

  row: {
    flexDirection: 'row',
    gap: 10,
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 9,
  },

  metric: {
    flex: 1,
    minWidth: 0,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 13,
    backgroundColor: '#E9ECDF',
    gap: 8,
  },

  metricDark: {
    backgroundColor: COLORS.forestLight,
    borderWidth: 1,
    borderColor: '#49644D',
  },

  metricHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  label: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.4,
    flexShrink: 1,
  },

  labelDark: {
    color: COLORS.lime,
  },

  metricValue: {
    color: COLORS.forest,
    fontSize: 21,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
    letterSpacing: -0.5,
  },

  // ==========================================
  // CARD
  // ==========================================

  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 19,
    padding: 16,
    gap: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.forest,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.04,
    shadowRadius: 5,
    elevation: 1,
  },

  cardTitle: {
    color: COLORS.forest,
    fontSize: 17,
    fontWeight: '800',
  },

  iconBox: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: '#E9ECDF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },

  dataText: {
    color: COLORS.forest,
    fontSize: 13,
    fontWeight: '700',
    flexShrink: 1,
    fontVariant: ['tabular-nums'],
  },

  // ==========================================
  // INPUT TÊN HÀNH TRÌNH
  // ==========================================

  inputWrapper: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
    borderRadius: 12,
  },

  input: {
    flex: 1,
    color: COLORS.forest,
    fontSize: 14,
    paddingVertical: 12,
  },

  activeJourney: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.sage,
    borderColor: '#CAD6BF',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },

  activeName: {
    color: COLORS.forest,
    fontSize: 14,
    fontWeight: '800',
    flex: 1,
  },

  // ==========================================
  // BUTTONS
  // ==========================================

  button: {
    backgroundColor: COLORS.orange,
    minHeight: 55,
    padding: 15,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },

  buttonText: {
    fontSize: 15,
    fontWeight: '800',
    textAlign: 'center',
    flexShrink: 1,
  },

  secondaryButton: {
    backgroundColor: '#E9ECDF',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  dangerButton: {
    backgroundColor: '#F5DEDA',
    borderWidth: 1,
    borderColor: '#E7C4BA',
  },

  disabled: {
    opacity: 0.45,
  },

  // ==========================================
  // WARNING
  // ==========================================

  warning: {
    backgroundColor: '#F5DEDA',
    padding: 14,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  warningText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.red,
    lineHeight: 20,
  },

  note: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    paddingHorizontal: 2,
  },

  noteText: {
    flex: 1,
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 18,
  },

  // ==========================================
  // HISTORY
  // ==========================================

  summary: {
    flexDirection: 'row',
    gap: 10,
    borderRadius: 18,
  },

  savedText: {
    color: COLORS.forest,
    backgroundColor: COLORS.sage,
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontSize: 11,
    fontWeight: '800',
  },

  deleteIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: '#F5DEDA',
    justifyContent: 'center',
    alignItems: 'center',
  },

  historyActions: {
    flexDirection: 'row',
    gap: 9,
  },

  smallButton: {
    flex: 1,
    backgroundColor: '#E9ECDF',
    borderRadius: 11,
    borderColor: COLORS.border,
    borderWidth: 1,
    minHeight: 44,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
  },

  smallButtonText: {
    color: COLORS.forest,
    fontSize: 12,
    fontWeight: '800',
    flexShrink: 1,
  },

  // ==========================================
  // EMPTY HISTORY
  // ==========================================

  emptyCard: {
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    borderColor: COLORS.border,
    borderWidth: 1,
    padding: 26,
    gap: 17,
  },

  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.sage,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ==========================================
  // FOOTER
  // ==========================================

  credit: {
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 12,
    fontSize: 10,
    letterSpacing: 1,
    fontWeight: '700',
  },

  // ==========================================
  // BOTTOM NAVIGATION
  // ==========================================

  navigation: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    gap: 10,
  },

  navItem: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },

  navActive: {
    backgroundColor: COLORS.sage,
  },

  navText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.muted,
  },

  navTextActive: {
    color: COLORS.forest,
    fontWeight: '800',
  },
});
