import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import ApiService from '../../services/ApiService';

export default function CustomerFetchScreen() {
  const [accessCode, setAccessCode] = useState(['', '', '', '']);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (value, index) => {
    const newCode = [...accessCode];
    newCode[index] = value;
    setAccessCode(newCode);

    // 自动聚焦到下一个输入框
    if (value && index < 3) {
      const nextInput = ref.current[index + 1];
      if (nextInput) {
        nextInput.focus();
      }
    }
  };

  const handleFetchFood = async () => {
    const code = accessCode.join('');
    if (code.length !== 4) {
      Alert.alert('提示', '请输入完整的4位取餐码');
      return;
    }

    setLoading(true);
    try {
      const response = await ApiService.fetchFood(code);
      if (response.success) {
        Alert.alert('成功', '取件成功！请取走您的餐品');
        setAccessCode(['', '', '', '']);
      } else {
        Alert.alert('失败', `取件失败：${response.message}`);
      }
    } catch (error) {
      Alert.alert('错误', '网络错误，请稍后重试');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleContactRider = () => {
    Alert.alert('联系骑手', '联系骑手功能开发中...');
  };

  const handleContactService = () => {
    Alert.alert('客服电话', '400-2222-2222');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>顾客取件</Text>
      </View>

      <View style={styles.scanQr}>
        <View style={styles.qrCode}>
          <Text style={styles.qrText}>📱</Text>
        </View>
        <Text style={styles.scanText}>扫码取餐免排队</Text>
      </View>

      <View style={styles.inputSection}>
        <Text style={styles.inputLabel}>请输入4位取餐码</Text>
        <View style={styles.accessCodeInput}>
          {accessCode.map((digit, index) => (
            <TextInput
              key={index}
              style={styles.codeInput}
              value={digit}
              onChangeText={(value) => handleInputChange(value, index)}
              keyboardType="numeric"
              maxLength={1}
              editable={!loading}
            />
          ))}
        </View>
        <TouchableOpacity 
          style={[styles.btn, loading && styles.btnDisabled]} 
          onPress={handleFetchFood}
          disabled={loading}
        >
          <Text style={styles.btnText}>{loading ? '处理中...' : '取件'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.problemSection}>
        <Text style={styles.problemTitle}>取件遇到问题？</Text>
        <View style={styles.problemButtons}>
          <TouchableOpacity style={styles.problemBtn} onPress={handleContactRider}>
            <Text style={styles.problemBtnText}>联系骑手</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.problemBtn} onPress={handleContactService}>
            <Text style={styles.problemBtnText}>联系客服</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  contentContainer: {
    paddingBottom: 100,
  },
  header: {
    backgroundColor: '#4ecdc4',
    padding: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
  },
  scanQr: {
    alignItems: 'center',
    marginVertical: 30,
  },
  qrCode: {
    width: 200,
    height: 200,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  qrText: {
    fontSize: 80,
  },
  scanText: {
    fontSize: 14,
    color: '#666',
  },
  inputSection: {
    paddingHorizontal: 20,
    marginVertical: 20,
  },
  inputLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    textAlign: 'center',
  },
  accessCodeInput: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 20,
  },
  codeInput: {
    width: 50,
    height: 60,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    fontSize: 24,
    textAlign: 'center',
    backgroundColor: 'white',
  },
  btn: {
    backgroundColor: '#4ecdc4',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnDisabled: {
    backgroundColor: '#a0d9d4',
  },
  btnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  problemSection: {
    paddingHorizontal: 20,
    marginTop: 30,
  },
  problemTitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    textAlign: 'center',
  },
  problemButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  problemBtn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
  },
  problemBtnText: {
    color: '#666',
    fontSize: 14,
  },
});