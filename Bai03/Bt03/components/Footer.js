
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Footer({ width }) {
  const barcode = [
    2, 5, 2, 3, 7, 2, 4, 2, 6, 3,
    2, 5, 3, 7, 2, 4, 2, 6, 2, 3,
  ];

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <Text style={styles.kicker}>
          ● SIGNATURE EDITION / 2026
        </Text>

        <Text style={styles.index}>03 / 03</Text>
      </View>

      <Text
        style={[
          styles.logo,
          {
            fontSize: width >= 900
              ? 110
              : width >= 600
              ? 85
              : 60,
          },
        ]}
      >
        KHOI®
      </Text>

      <Text style={styles.slogan}>
        DESIGNED TO BE DIFFERENT.
      </Text>

      <View style={styles.line} />

      <View
        style={{
          flexDirection: width >= 600 ? 'row' : 'column',
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        <View>
          <Text style={styles.label}>
            01 / DEVELOPER
          </Text>

          <Text style={styles.name}>
            LÊ NGỌC KHÔI
          </Text>

          <Text style={styles.detail}>
            MSSV: CDCNTT18B16
          </Text>

          <Text style={styles.detail}>
            React Native / Expo Snack
          </Text>
        </View>

        <View>
          <Text style={styles.label}>
            02 / PROJECT
          </Text>

          <Text style={styles.name}>
            SCREENAPP
          </Text>

          <Text style={styles.detail}>
            Bài 3 — Sử dụng các API
          </Text>

          <Text style={styles.detail}>
            React-Native / Bai03 / Bt03
          </Text>
        </View>
      </View>

      <View style={styles.line} />

      <View style={styles.barcode}>
        {barcode.map((item, index) => (
          <View
            key={index}
            style={{
              width: item,
              height: 40,
              backgroundColor: '#D9F54A',
            }}
          />
        ))}
      </View>

      <Text style={styles.code}>
        CDCNTT18B16 / SCREENAPP / V3.0
      </Text>

      <Text style={styles.copyright}>
        © 2026 KHOI SNEAKERS — STUDENT PROJECT
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#171717',
    padding: 24,
    marginTop: 30,
    borderTopWidth: 8,
    borderTopColor: '#FF531F',
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  kicker: {
    color: '#D9F54A',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
  index: {
    color: '#AAAAAA',
    fontSize: 10,
    fontWeight: '900',
  },
  logo: {
    color: '#FF531F',
    fontWeight: '900',
    letterSpacing: -5,
    marginTop: 16,
  },
  slogan: {
    color: '#D9F54A',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },
  line: {
    height: 1,
    backgroundColor: '#454545',
    marginVertical: 24,
  },
  label: {
    color: '#FF531F',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 10,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
    marginBottom: 10,
  },
  detail: {
    color: '#AAAAAA',
    fontSize: 12,
    marginBottom: 7,
  },
  barcode: {
    flexDirection: 'row',
    gap: 3,
    alignItems: 'center',
  },
  code: {
    color: '#D9F54A',
    fontSize: 9,
    letterSpacing: 1,
    marginTop: 10,
  },
  copyright: {
    color: '#999999',
    fontSize: 9,
    marginTop: 24,
  },
});
