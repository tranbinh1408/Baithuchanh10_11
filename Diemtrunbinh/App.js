import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const App = () => {
  const [toan, setToan] = useState('');
  const [ly, setLy] = useState('');
  const [hoa, setHoa] = useState('');
  const [diemTrungBinh, setDiemTrungBinh] = useState(null);

  const tinhDiemTrungBinh = () => {
    const diemToan = parseFloat(toan);
    const diemLy = parseFloat(ly);
    const diemHoa = parseFloat(hoa);

    if (isNaN(diemToan) || isNaN(diemLy) || isNaN(diemHoa)) {
      alert('Vui lòng nhập đầy đủ điểm cho cả 3 môn!');
      return;
    }

    const trungBinh = (diemToan + diemLy + diemHoa) / 3;
    setDiemTrungBinh(trungBinh.toFixed(2));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Tính Điểm Trung Bình</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Điểm Toán:</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập điểm Toán"
            keyboardType="numeric"
            value={toan}
            onChangeText={setToan}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Điểm Lý:</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập điểm Lý"
            keyboardType="numeric"
            value={ly}
            onChangeText={setLy}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Điểm Hóa:</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập điểm Hóa"
            keyboardType="numeric"
            value={hoa}
            onChangeText={setHoa}
          />
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={tinhDiemTrungBinh}
        >
          <Text style={styles.buttonText}>Tính Điểm</Text>
        </TouchableOpacity>

        {diemTrungBinh !== null && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultLabel}>Điểm Trung Bình:</Text>
            <Text style={styles.resultValue}>{diemTrungBinh}</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#007bff',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultContainer: {
    marginTop: 30,
    padding: 20,
    backgroundColor: '#e7f3ff',
    borderRadius: 8,
    alignItems: 'center',
  },
  resultLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  resultValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007bff',
  },
});

export default App;

