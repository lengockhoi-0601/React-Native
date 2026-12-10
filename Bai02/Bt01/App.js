import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';

const mono = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
});

// Component tiêu đề
function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.logo}>
        <Text style={styles.green}>{'</> '}</Text>
        khoi.dev
      </Text>

      <View style={styles.badge}>
        <Text style={styles.badgeText}>
          ● AVAILABLE
        </Text>
      </View>
    </View>
  );
}

// Component hiển thị mã nguồn
function CodeEditor() {
  return (
    <View style={styles.editor}>
      <View style={styles.editorHeader}>
        {['#FF605C', '#FFBD44', '#00CA4E'].map(color => (
          <View
            key={color}
            style={[styles.dot, { backgroundColor: color }]}
          />
        ))}
        <Text style={styles.fileName}>profile.js</Text>
      </View>

      <View style={styles.codeBody}>
        <Text style={styles.code}>
          <Text style={styles.purple}>const </Text>
          developer = {'{'}
        </Text>

        <Text style={styles.code}>
          {'  name: '}
          <Text style={styles.string}>
            'Lê Ngọc Khôi'
          </Text>,
        </Text>

        <Text style={styles.code}>
          {'  role: '}
          <Text style={styles.string}>'Student'</Text>,
        </Text>

        <Text style={styles.code}>
          {'  passion: '}
          <Text style={styles.string}>'Technology'</Text>,
        </Text>

        <Text style={styles.code}>
          {'  learning: '}
          <Text style={styles.blue}>true</Text>
        </Text>

        <Text style={styles.code}>{'};'}</Text>
      </View>
    </View>
  );
}

// Component thông tin cá nhân
function Profile() {
  return (
    <View style={styles.profile}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>NK_</Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.path}>~/hello-world</Text>
        <Text style={styles.name}>Lê Ngọc Khôi</Text>
        <Text style={styles.subtitle}>
          Student & Future Developer
        </Text>
      </View>
    </View>
  );
}

// Component tiêu đề tái sử dụng
function SectionTitle({ title }) {
  return (
    <Text style={styles.sectionTitle}>
      <Text style={styles.green}># </Text>
      {title}
    </Text>
  );
}

// Component giới thiệu
function About() {
  return (
    <View style={styles.section}>
      <SectionTitle title="About me" />

      <View style={styles.card}>
        <Text style={styles.description}>
          Học hỏi mỗi ngày, viết những dòng code
          đầu tiên và xây dựng sản phẩm theo
          cách của riêng mình.
        </Text>
      </View>
    </View>
  );
}

// Component thẻ công nghệ
function SkillCard({ icon, name, color }) {
  return (
    <View style={styles.skillCard}>
      <Text style={[styles.skillIcon, { color }]}>
        {icon}
      </Text>
      <Text style={styles.skillName}>{name}</Text>
    </View>
  );
}

function Skills() {
  return (
    <View style={styles.section}>
      <SectionTitle title="Tech stack" />

      <View style={styles.skillRow}>
        <SkillCard
          icon="⚛"
          name="React Native"
          color="#149ECA"
        />

        <SkillCard
          icon="JS"
          name="JavaScript"
          color="#AA8500"
        />

        <SkillCard
          icon="◇"
          name="Expo"
          color="#24292F"
        />
      </View>
    </View>
  );
}

// Component dự án
function Projects() {
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={styles.section}>
      <SectionTitle title="Projects" />

      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.7}
        accessibilityRole="button"
        onPress={() => setExpanded(!expanded)}
      >
        <View style={styles.projectHeader}>
          <Text style={styles.projectName}>
            ▱ MyApp_V2
          </Text>

          <Text style={styles.arrow}>
            {expanded ? '↑' : '↗'}
          </Text>
        </View>

        <Text style={styles.projectDescription}>
          React Native personal portfolio
        </Text>

        <View style={styles.projectMeta}>
          <View style={styles.languageDot} />
          <Text style={styles.metaText}>
            JavaScript · Bai02/Bt01
          </Text>
        </View>
      </TouchableOpacity>

      {expanded && (
        <View style={styles.terminal}>
          <Text style={styles.terminalText}>
            $ project.open()
          </Text>

          <Text style={styles.terminalText}>
            ✓ MyApp_V2 loaded successfully.
          </Text>
        </View>
      )}
    </View>
  );
}

// Component cuối trang
function Footer() {
  return (
    <View>
      <View style={styles.terminal}>
        <Text style={styles.terminalText}>
          $ keep_learning --everyday _
        </Text>
      </View>

      <Text style={styles.footer}>
        Built with React Native ♡ by Khôi
      </Text>
    </View>
  );
}

// Component chính
export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Header />
        <CodeEditor />
        <Profile />
        <About />
        <Skills />
        <Projects />
        <Footer />
      </ScrollView>
    </View>
  );
}

// CSS giao diện React Native
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F8FA',
  },
  content: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 30,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  logo: {
    fontFamily: mono,
    fontSize: 21,
    fontWeight: 'bold',
    color: '#24292F',
  },
  green: {
    color: '#16834B',
  },
  purple: {
    color: '#8250DF',
  },
  string: {
    color: '#116329',
  },
  blue: {
    color: '#0550AE',
  },
  badge: {
    backgroundColor: '#E4F4E9',
    borderWidth: 1,
    borderColor: '#C5E4D0',
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  badgeText: {
    fontFamily: mono,
    fontSize: 9,
    color: '#16834B',
  },
  editor: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D0D7DE',
    borderRadius: 10,
    overflow: 'hidden',
  },
  editorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    padding: 12,
    backgroundColor: '#EDF0F3',
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 5,
  },
  fileName: {
    fontFamily: mono,
    fontSize: 11,
    color: '#68727E',
    marginLeft: 10,
  },
  codeBody: {
    padding: 16,
  },
  code: {
    fontFamily: mono,
    fontSize: 12,
    lineHeight: 24,
    color: '#24292F',
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    marginVertical: 25,
  },
  avatar: {
    width: 67,
    height: 67,
    borderRadius: 13,
    backgroundColor: '#E0F1E5',
    borderWidth: 1,
    borderColor: '#C1DFC9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontFamily: mono,
    fontSize: 25,
    fontWeight: 'bold',
    color: '#16834B',
  },
  path: {
    fontFamily: mono,
    fontSize: 11,
    color: '#16834B',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: -1,
    color: '#24292F',
    marginVertical: 4,
  },
  subtitle: {
    fontSize: 12,
    color: '#66717D',
  },
  section: {
    marginBottom: 22,
  },
  sectionTitle: {
    fontFamily: mono,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#24292F',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D0D7DE',
    borderRadius: 9,
    padding: 15,
  },
  description: {
    fontSize: 13,
    lineHeight: 23,
    color: '#57606A',
  },
  skillRow: {
    flexDirection: 'row',
    gap: 8,
  },
  skillCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D0D7DE',
    borderRadius: 8,
    paddingVertical: 15,
    paddingHorizontal: 3,
    alignItems: 'center',
  },
  skillIcon: {
    fontSize: 29,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  skillName: {
    fontFamily: mono,
    fontSize: 10,
    textAlign: 'center',
    color: '#24292F',
  },
  projectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  projectName: {
    fontFamily: mono,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0969DA',
  },
  arrow: {
    fontSize: 18,
    color: '#57606A',
  },
  projectDescription: {
    fontSize: 12,
    color: '#66717D',
    marginVertical: 10,
  },
  projectMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  languageDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#F1E05A',
  },
  metaText: {
    fontFamily: mono,
    fontSize: 10,
    color: '#66717D',
  },
  terminal: {
    backgroundColor: '#E8F3EB',
    borderWidth: 1,
    borderColor: '#C8DFCE',
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
  },
  terminalText: {
    fontFamily: mono,
    fontSize: 11,
    lineHeight: 21,
    color: '#116329',
  },
  footer: {
    fontFamily: mono,
    fontSize: 10,
    color: '#8C959F',
    textAlign: 'center',
    marginTop: 22,
  },
});

