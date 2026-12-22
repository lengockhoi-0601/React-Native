import React, { useState } from 'react';
import { View, Text, StyleSheet, Linking, Share, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '../context/AppContext';
import { STUDENT } from '../constants/theme';
import { Page, Header, Heading, Panel, Action, Field, Footer } from '../components/ScreenUI';

export default function ContactScreen({ navigation }) {
  const { theme, showToast } = useApp();
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [layoutWidth, setLayoutWidth] = useState(0);
  const desktop = layoutWidth >= 740;

  const createFeedback = () => {
    if (!name.trim() || !subject.trim() || !message.trim()) {
      setError('Vui lòng nhập họ tên, tiêu đề và nội dung.');
      setFeedback('');
      return;
    }
    setError('');
    setFeedback(`GÓP Ý — KHOI. ADVENTURE 2.0\n\nHọ tên: ${name.trim()}\nTiêu đề: ${subject.trim()}\n\n${message.trim()}`);
    showToast('Đã tạo bản góp ý để sao chép hoặc chia sẻ');
  };
  const updateField = (setter) => (value) => {
    setter(value); setFeedback(''); setError('');
  };
  const openGitHub = async () => {
    try { await Linking.openURL(STUDENT.github); }
    catch { showToast('Không thể mở GitHub', 'error'); }
  };
  const copyOrShare = async () => {
    if (!feedback) return;
    try {
      if (Platform.OS === 'web') {
        if (globalThis.navigator?.clipboard) {
          await globalThis.navigator.clipboard.writeText(feedback);
          showToast('Đã sao chép bản góp ý');
        } else showToast('Hãy chọn và sao chép nội dung bên dưới', 'info');
      } else await Share.share({ message: feedback });
    } catch { showToast('Bạn vẫn có thể chọn và sao chép nội dung', 'info'); }
  };

  return (
    <Page maxWidth={1250} keyboard>
      <Header navigation={navigation} fromDrawer/>
      <Heading title="Kết nối cùng Khôi." subtitle="Góp ý cho dự án và tìm hiểu nhà phát triển."/>
      <View onLayout={(event) => setLayoutWidth(event.nativeEvent.layout.width)}
        style={[styles.body, desktop && { flexDirection: 'row' }]}>
        <View style={{ flex: 1, minWidth: 0, gap: 16 }}>
          <LinearGradient colors={['#183D32', '#102B23']} style={styles.developer}>
            <View style={styles.avatar}><Text style={styles.initials}>{STUDENT.avatar}</Text></View>
            <Text style={styles.name}>{STUDENT.name}</Text>
            <Text style={styles.role}>{STUDENT.role}</Text>
            <Text style={{ color: '#FFC095', fontSize: 13, fontWeight: '800' }}>{STUDENT.studentId}</Text>
            <View style={{ width: '100%', height: 1, backgroundColor: '#52796F' }}/>
            <Text style={{ color: '#DDE9E1', textAlign: 'center', lineHeight: 23, fontSize: 14 }}>{STUDENT.slogan}</Text>
          </LinearGradient>
          <Panel>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Ionicons name="logo-github" size={26} color={theme.primary}/>
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={{ color: theme.text, fontSize: 16, fontWeight: '900' }}>GitHub</Text>
                <Text style={{ color: theme.muted, fontSize: 12 }}>lengockhoi-0601</Text>
              </View>
            </View>
            <Action title="Xem GitHub" icon="open-outline" variant="secondary" onPress={openGitHub}/>
          </Panel>
        </View>

        <Panel style={{ flex: 1.35 }}>
          <Text style={{ color: theme.text, fontSize: 24, fontWeight: '900' }}>Góp ý cho ứng dụng</Text>
          <Text style={{ color: theme.muted, fontSize: 13, lineHeight: 21 }}>Tạo bản góp ý có thể sao chép hoặc chia sẻ. Biểu mẫu không tự gửi dữ liệu qua mạng.</Text>

          <Field label="Họ và tên" value={name} onChangeText={updateField(setName)} placeholder="Nhập họ và tên" maxLength={60}/>
          <Field label="Tiêu đề" value={subject} onChangeText={updateField(setSubject)} placeholder="Tiêu đề góp ý" maxLength={100}/>
          <Field label="Nội dung" value={message} onChangeText={updateField(setMessage)} multiline maxLength={1500} placeholder="Viết góp ý..."/>
          {!!error && <Text accessibilityLiveRegion="polite" style={{ color: theme.danger, fontSize: 13 }}>{error}</Text>}
          <Action title="Tạo bản góp ý" icon="document-text-outline" variant="accent" onPress={createFeedback}/>

          {!!feedback && (
            <View style={[styles.feedbackBox, { backgroundColor: theme.category }]}>
              <Text selectable style={{ color: theme.text, fontSize: 13, lineHeight: 21 }}>{feedback}</Text>
              <Action title={Platform.OS === 'web' ? 'Sao chép góp ý' : 'Chia sẻ góp ý'} icon="copy-outline" onPress={copyOrShare}/>
            </View>
          )}

          <Action title="Xóa nội dung" variant="secondary" onPress={() => {
            setName(''); setSubject(''); setMessage(''); setError(''); setFeedback('');
          }}/>
        </Panel>
      </View>
      <Footer/>
    </Page>
  );
}

const styles = StyleSheet.create({
  body: { gap: 16, alignItems: 'stretch' },
  developer: { borderRadius: 24, padding: 27, alignItems: 'center', gap: 14 },
  avatar: { width: 86, height: 86, borderRadius: 43, backgroundColor: '#B85420', alignItems: 'center', justifyContent: 'center' },
  initials: { fontSize: 31, fontWeight: '900', color: '#FFFFFF' },
  name: { color: '#FFFFFF', fontSize: 25, fontWeight: '900', textAlign: 'center' },
  role: { color: '#A8B9A3', fontSize: 13, textAlign: 'center' },
  feedbackBox: { padding: 15, borderRadius: 14, gap: 12 },
});