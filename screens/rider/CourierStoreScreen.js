import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import ApiService from '../../services/ApiService';

export default function CourierStoreScreen() {
  const [recipientName, setRecipientName] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [courierPhone, setCourierPhone] = useState('');
  const [parcelInfo, setParcelInfo] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCourierStore = async () => {
    // 验证输入
    if (!recipientName || !recipientPhone || !courierPhone || !parcelInfo) {
      Alert.alert('提示', '请填写完整的快递存件信息');
      return;
    }

    if (recipientPhone.length !== 11) {
      Alert.alert('提示', '请输入正确的收件人手机号');
      return;
    }

    if (courierPhone.length !== 11) {
      Alert.alert('提示', '请输入正确的快递员手机号');
      return;
    }

    setLoading(true);
    try {
      const response = await ApiService.courierStore(
        '53034431609', // 柜机ID
        recipientName,
        recipientPhone,
        courierPhone,
        parcelInfo
      );

      if (response.success) {
        Alert.alert('成功', `快递存件成功！\n取件码：${response.data.order.accessCode}\n请将快递放入格口并关闭门`);
        // 清空输入
        setRecipientName('');
        setRecipientPhone('');
        setCourierPhone('');
        setParcelInfo('');
      } else {
        Alert.alert('失败', `快递存件失败：${response.message}`);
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
        <Text style={styles.headerTitle}>快递员存件</Text>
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
        <Text style={styles.sectionTitle}>收件人信息</Text>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>收件人姓名</Text>
          <TextInput
            style={styles.input}
            value={recipientName}
            onChangeText={setRecipientName}
            placeholder="请输入收件人姓名"
            editable={!loading}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>收件人手机号</Text>
          <TextInput
            style={styles.input}
            value={recipientPhone}
            onChangeText={setRecipientPhone}
            placeholder="请输入收件人手机号"
            keyboardType="phone-pad"
            editable={!loading}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>快递员信息</Text>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>快递员手机号</Text>
          <TextInput
            style={styles.input}
            value={courierPhone}
            onChangeText={setCourierPhone}
            placeholder="请输入快递员手机号"
            keyboardType="phone-pad"
            editable={!loading}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>快递信息</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={parcelInfo}
            onChangeText={setParcelInfo}
            placeholder="请输入快递信息（如：文件、小包裹等）"
            multiline
            numberOfLines={3}
            editable={!loading}
          />
        </View>
        <TouchableOpacity 
          style={[styles.btn, loading && styles.btnDisabled]} 
          onPress={handleCourierStore}
          disabled={loading}
        >
          <Text style={styles.btnText}>{loading ? '处理中...' : '快递存件'}</Text>
        </TouchableOpacity>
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
    marginBottom: 15,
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
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  btn: {
    backgroundColor: '#ff6b35',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  btnDisabled: {
    backgroundColor: '#ffb38a',
  },
  btnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
});