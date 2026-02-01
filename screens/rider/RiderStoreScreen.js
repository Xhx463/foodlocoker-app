import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import ApiService from '../../services/ApiService';

export default function RiderStoreScreen() {
  const [userPhone, setUserPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleStoreFood = async () => {
    if (!userPhone || userPhone.length !== 4) {
      Alert.alert('提示', '请输入正确的手机号后4位');
      return;
    }

    setLoading(true);
    try {
      const response = await ApiService.storeFood(
        '53034431609', // 柜机ID
        `1380000${userPhone}`, // 模拟完整手机号
        '13800000000' // 配送电话
      );

      if (response.success) {
        Alert.alert('成功', `存餐成功！取餐码：${response.data.order.取餐码}`);
        setUserPhone('');
      } else {
        Alert.alert('失败', `存餐失败：${response.message}`);
      }
    } catch (error) {
      Alert.alert('错误', '网络错误，请稍后重试');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>骑手存餐</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>柜机信息</Text>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>柜机号</Text>
          <Text style={styles.infoValue}>测试柜</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>地址</Text>
          <Text style={styles.infoValue}>测试站点</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>顾客信息</Text>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>输入顾客手机号后4位</Text>
          <TextInput
            style={styles.input}
            value={userPhone}
            onChangeText={setUserPhone}
            placeholder="请输入顾客手机号后4位"
            keyboardType="phone-pad"
            maxLength={4}
            editable={!loading}
          />
        </View>
      </View>

      <View style={styles.scanQr}>
        <View style={styles.qrCode}>
          <Text style={styles.qrText}>📱</Text>
        </View>
        <Text style={styles.scanText}>请扫描二维码存餐</Text>
      </View>

      <TouchableOpacity 
        style={[styles.btn, loading && styles.btnDisabled]} 
        onPress={handleStoreFood}
        disabled={loading}
      >
        <Text style={styles.btnText}>{loading ? '处理中...' : '存餐'}</Text>
      </TouchableOpacity>

      <View style={styles.note}>
        <Text style={styles.noteText}>提示：<Text style={styles.noteLink}>短信推送取餐码</Text></Text>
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
    backgroundColor: '#ff6b35',
    padding: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
  },
  section: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 15,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
  },
  infoValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  inputGroup: {
    marginBottom: 10,
  },
  inputLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  scanQr: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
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
  btn: {
    backgroundColor: '#ff6b35',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
  },
  btnDisabled: {
    backgroundColor: '#ffb38a',
  },
  btnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  note: {
    alignItems: 'center',
  },
  noteText: {
    fontSize: 12,
    color: '#999',
  },
  noteLink: {
    color: '#ff6b35',
    textDecorationLine: 'underline',
  },
});