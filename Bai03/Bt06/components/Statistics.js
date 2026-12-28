import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Statistics({
  notes = [],
  colors,
  onShowAll,
  onShowImportant,
}) {
  const important = notes.filter(
    (note) => note.important
  ).length;

  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <Text style={styles.eyebrow}>
          THE COLLECTION
        </Text>

        <Ionicons
          name="book-outline"
          size={22}
          color="#F5D77E"
        />
      </View>

      <View style={styles.row}>
        <TouchableOpacity
          style={styles.stat}
          onPress={onShowAll}
        >
          <Text style={styles.number}>
            {String(notes.length).padStart(2, '0')}
          </Text>

          <Text style={styles.label}>
            Tổng ghi chú
          </Text>
        </TouchableOpacity>

        <View style={styles.divider}/>

        <TouchableOpacity
          style={styles.stat}
          onPress={onShowImportant}
        >
          <Text style={[
            styles.number,
            { color: '#F5D77E' },
          ]}>
            {String(important).padStart(2, '0')}
          </Text>

          <Text style={styles.label}>
            Quan trọng
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <View style={styles.dot}/>

        <Text style={styles.footerText}>
          YOUR PERSONAL ARCHIVE
        </Text>

        <Text style={styles.volume}>
          NO. 01
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#17283E',
    borderRadius: 16,
    padding: 22,
    marginBottom: 22,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eyebrow: {
    color: '#F5D77E',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  stat: {
    flex: 1,
    paddingHorizontal: 8,
  },
  number: {
    color: '#FFFFFF',
    fontSize: 46,
    fontWeight: '300',
    letterSpacing: -2,
  },
  label: {
    color: '#C3CDDA',
    fontSize: 12,
    marginTop: 4,
  },
  divider: {
    width: 1,
    height: 60,
    backgroundColor: '#FFFFFF30',
    marginHorizontal: 15,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#FFFFFF25',
    paddingTop: 15,
    gap: 7,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#F5D77E',
  },
  footerText: {
    color: '#C3CDDA',
    fontSize: 8,
    letterSpacing: 1.2,
  },
  volume: {
    color: '#F5D77E',
    fontSize: 9,
    marginLeft: 'auto',
  },
});