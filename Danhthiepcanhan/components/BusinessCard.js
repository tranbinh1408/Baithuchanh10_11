import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const BusinessCard = () => {
  return (
    <View style={styles.card}>
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>A</Text>
        </View>
      </View>
      
      {/* Thông tin */}
      <View style={styles.infoContainer}>
        <Text style={styles.name}>Nguyễn Văn A</Text>
        <Text style={styles.job}>Lập trình viên</Text>
        
        <View style={styles.divider} />
        
        <View style={styles.contactContainer}>
          <Text style={styles.contactLabel}>Email:</Text>
          <Text style={styles.contactValue}>nguyenvana@example.com</Text>
        </View>
        
        <View style={styles.contactContainer}>
          <Text style={styles.contactLabel}>Điện thoại:</Text>
          <Text style={styles.contactValue}>0123 456 789</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 30,
    width: '100%',
    maxWidth: 350,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  avatarContainer: {
    marginBottom: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#4A90E2',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#4A90E2',
  },
  avatarText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  infoContainer: {
    alignItems: 'center',
    width: '100%',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
    textAlign: 'center',
  },
  job: {
    fontSize: 18,
    color: '#4A90E2',
    marginBottom: 20,
    fontWeight: '600',
    textAlign: 'center',
  },
  divider: {
    width: '80%',
    height: 1,
    backgroundColor: '#E0E0E0',
    marginBottom: 20,
  },
  contactContainer: {
    flexDirection: 'row',
    marginBottom: 12,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactLabel: {
    fontSize: 16,
    color: '#666666',
    marginRight: 8,
    fontWeight: '500',
  },
  contactValue: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '400',
  },
});

export default BusinessCard;
