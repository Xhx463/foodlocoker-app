import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import ApiService from '../../services/ApiService';

export default function SendParcelScreen() {
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [parcelInfo, setParcelInfo] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendParcel = async () => {
    // 验证输入
    if (!senderName || !senderPhone || !recipientName || !recipientPhone || !parcelInfo) {
      Alert.alert('提示', '请填写完整的寄件信息');
      return;
    }

    if (senderPhone.length !== 11) {
      Alert.alert('提示', '请输入正确的寄件人手机号');
      return;
    }

    if (recipientPhone.length !== 11) {
      Alert.alert('提示', '请输入正确的收件人手机号');
      return;
    }

    setLoading(true);
    try {
      const response = await ApiService.sendParcel(
        '53034431609', // 柜机ID
        senderName,
        senderPhone,
        recipientName,
        recipientPhone,
        parcelInfo
      );

      if (response.success) {
        Alert.alert('成功', `寄件成功！\n取件码：${response.data.order.accessCode}\n请将快递放入格口并关闭门`);
        // 清空输入
        setSenderName('');
        setSenderPhone('');
        setRecipientName('');
        setRecipientPhone('');
        setParcelInfo('');
      } else {
        Alert.alert('失败', `寄件失败：${response.message}`);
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
        <Text style={styles.headerTitle}>寄快递</Text>
      </View>

      <View style={styles.formSection}>
        <Text style={styles.sectionTitle}>寄件人信息</Text>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>姓名</Text>
          <TextInput
            style={styles.input}
            value={senderName}
            onChangeText={setSenderName}
            placeholder="请输入您的姓名"
            editable={!loading}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>手机号</Text>
          <TextInput
            style={styles.input}
            value={senderPhone}
            onChangeText={setSenderPhone}
            placeholder="请输入您的手机号"
            keyboardType="phone-pad"
            editable={!loading}
          />
        </View>
      </View>

      <View style={styles.formSection}>
        <Text style={styles.sectionTitle}>收件人信息</Text>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>姓名</Text>
          <TextInput
            style={styles.input}
            value={recipientName}
            onChangeText={setRecipientName}
            placeholder="请输入收件人姓名"
            editable={!loading}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>手机号</Text>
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

      <View style={styles.formSection}>
        <Text style={styles.sectionTitle}>快递信息</Text>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>快递详情</Text>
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
          onPress={handleSendParcel}
          disabled={loading}
        >
          <Text style={styles.btnText}>{loading ? '处理中...' : '提交寄件'}</Text>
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
    backgroundColor: '#4ecdc4',
    padding: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
  },
  formSection: {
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
    backgroundColor: '#4ecdc4',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  btnDisabled: {
    backgroundColor: '#a0d9d4',
  },
  btnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
});