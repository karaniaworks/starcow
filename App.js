import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

// ---------------------------------------------------------------------------
// Thème
// ---------------------------------------------------------------------------
const theme = {
  bg: '#0E0E10',
  surface: '#18181B',
  surfaceAlt: '#232327',
  border: '#2E2E33',
  text: '#F5F5F5',
  textMuted: '#9A9AA2',
  accent: '#FFD60A',
  onAccent: '#0E0E10',
};

const TABS = [
  { key: 'home', label: 'Accueil', icon: '⌂' },
  { key: 'explore', label: 'Explorer', icon: '◎' },
  { key: 'profile', label: 'Profil', icon: '☺' },
];

// ---------------------------------------------------------------------------
// Composants communs
// ---------------------------------------------------------------------------
function Header({ title, subtitle }) {
  return (
    <View style={styles.header}>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

function Chip({ label, active, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      style={({ pressed }) => [
        styles.chip,
        active && styles.chipActive,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.chipText, active && styles.chipTextActive]}>
        {label}
      </Text>
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// Écran Accueil
// ---------------------------------------------------------------------------
const HIGHLIGHTS = [
  { id: '1', title: 'Nouvelle collection', text: 'Découvrez les pièces de la saison.' },
  { id: '2', title: 'Éditions limitées', text: 'Des séries courtes, disponibles peu de temps.' },
  { id: '3', title: 'Coulisses', text: "L'histoire derrière chaque création." },
];

function HomeScreen({ onExplore }) {
  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Header title="Starcow" subtitle="Bienvenue 👋" />

      <Card style={styles.hero}>
        <Text style={styles.heroKicker}>À LA UNE</Text>
        <Text style={styles.heroTitle}>Le meilleur de Starcow, au même endroit.</Text>
        <Pressable
          onPress={onExplore}
          accessibilityRole="button"
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.buttonText}>Explorer</Text>
        </Pressable>
      </Card>

      <Text style={styles.sectionTitle}>Pour vous</Text>
      {HIGHLIGHTS.map((item) => (
        <Card key={item.id}>
          <View style={styles.row}>
            <View style={styles.dot} />
            <View style={styles.flex}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardText}>{item.text}</Text>
            </View>
          </View>
        </Card>
      ))}
    </ScrollView>
  );
}

// ---------------------------------------------------------------------------
// Écran Explorer
// ---------------------------------------------------------------------------
const CATEGORIES = ['Tout', 'Vêtements', 'Accessoires', 'Art', 'Collabs'];

const ITEMS = [
  { id: 'a', name: 'Hoodie Étoile', category: 'Vêtements' },
  { id: 'b', name: 'Casquette Classic', category: 'Accessoires' },
  { id: 'c', name: 'Print Édition 01', category: 'Art' },
  { id: 'd', name: 'T-shirt Signature', category: 'Vêtements' },
  { id: 'e', name: 'Tote Bag', category: 'Accessoires' },
  { id: 'f', name: 'Capsule Collab', category: 'Collabs' },
];

function ExploreScreen() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Tout');

  const q = query.trim().toLowerCase();
  const results = ITEMS.filter(
    (it) =>
      (category === 'Tout' || it.category === category) &&
      (q === '' || it.name.toLowerCase().includes(q))
  );

  return (
    <ScrollView
      contentContainerStyle={styles.screen}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
    >
      <Header title="Explorer" subtitle="Trouvez votre prochaine pièce" />

      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Rechercher…"
        placeholderTextColor={theme.textMuted}
        style={styles.input}
        returnKeyType="search"
        clearButtonMode="while-editing"
        autoCorrect={false}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}
      >
        {CATEGORIES.map((c) => (
          <Chip key={c} label={c} active={c === category} onPress={() => setCategory(c)} />
        ))}
      </ScrollView>

      {results.length === 0 ? (
        <Card>
          <Text style={styles.cardTitle}>Aucun résultat</Text>
          <Text style={styles.cardText}>Essayez un autre mot-clé ou une autre catégorie.</Text>
        </Card>
      ) : (
        <View style={styles.grid}>
          {results.map((it) => (
            <Card key={it.id} style={styles.gridItem}>
              <View style={styles.thumb}>
                <Text style={styles.thumbText}>★</Text>
              </View>
              <Text style={styles.cardTitle} numberOfLines={1}>
                {it.name}
              </Text>
              <Text style={styles.cardText}>{it.category}</Text>
            </Card>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

// ---------------------------------------------------------------------------
// Écran Profil
// ---------------------------------------------------------------------------
function ProfileScreen() {
  const [notifications, setNotifications] = useState(true);
  const [newsletter, setNewsletter] = useState(false);

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Header title="Profil" />

      <Card style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>SC</Text>
        </View>
        <View style={styles.flex}>
          <Text style={styles.cardTitle}>Invité</Text>
          <Text style={styles.cardText}>Connectez-vous pour sauvegarder vos favoris.</Text>
        </View>
      </Card>

      <Text style={styles.sectionTitle}>Préférences</Text>
      <Card>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Notifications</Text>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: theme.border, true: theme.accent }}
            thumbColor={theme.text}
            ios_backgroundColor={theme.border}
          />
        </View>
        <View style={styles.separator} />
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Newsletter</Text>
          <Switch
            value={newsletter}
            onValueChange={setNewsletter}
            trackColor={{ false: theme.border, true: theme.accent }}
            thumbColor={theme.text}
            ios_backgroundColor={theme.border}
          />
        </View>
      </Card>

      <Text style={styles.sectionTitle}>À propos</Text>
      <Card>
        <Text style={styles.cardText}>Starcow · version 1.0.0</Text>
      </Card>
    </ScrollView>
  );
}

// ---------------------------------------------------------------------------
// Barre d'onglets (sans librairie de navigation)
// ---------------------------------------------------------------------------
function TabBar({ active, onChange }) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[styles.tabBar, { paddingBottom: Math.max(insets.bottom, 8) }]}
      accessibilityRole="tablist"
    >
      {TABS.map((tab) => {
        const selected = tab.key === active;
        return (
          <Pressable
            key={tab.key}
            onPress={() => onChange(tab.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={tab.label}
            style={styles.tabItem}
          >
            <Text style={[styles.tabIcon, selected && styles.tabActive]}>{tab.icon}</Text>
            <Text style={[styles.tabLabel, selected && styles.tabActive]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

// ---------------------------------------------------------------------------
// App
// ---------------------------------------------------------------------------
export default function App() {
  const [tab, setTab] = useState('home');

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <View style={styles.flex}>
          {tab === 'home' && <HomeScreen onExplore={() => setTab('explore')} />}
          {tab === 'explore' && <ExploreScreen />}
          {tab === 'profile' && <ProfileScreen />}
        </View>
        <TabBar active={tab} onChange={setTab} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg },
  flex: { flex: 1 },
  screen: { padding: 20, paddingBottom: 32, gap: 12 },
  pressed: { opacity: 0.7 },

  header: { marginBottom: 8 },
  title: { color: theme.text, fontSize: 34, fontWeight: '800' },
  subtitle: { color: theme.textMuted, fontSize: 16, marginTop: 4 },
  sectionTitle: {
    color: theme.text,
    fontSize: 20,
    fontWeight: '700',
    marginTop: 12,
  },

  card: {
    backgroundColor: theme.surface,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.border,
    padding: 16,
  },
  cardTitle: { color: theme.text, fontSize: 16, fontWeight: '600' },
  cardText: { color: theme.textMuted, fontSize: 14, marginTop: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: theme.accent },

  hero: { borderColor: theme.accent, borderWidth: 1, gap: 12 },
  heroKicker: { color: theme.accent, fontSize: 12, fontWeight: '700', letterSpacing: 1.5 },
  heroTitle: { color: theme.text, fontSize: 22, fontWeight: '700' },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: theme.accent,
    borderRadius: 12,
    paddingHorizontal: 20,
    minHeight: 44,
    justifyContent: 'center',
  },
  buttonText: { color: theme.onAccent, fontSize: 16, fontWeight: '700' },

  input: {
    backgroundColor: theme.surface,
    color: theme.text,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.border,
    paddingHorizontal: 14,
    minHeight: 44,
    fontSize: 16,
  },
  chips: { gap: 8, paddingVertical: 4 },
  chip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: theme.border,
    backgroundColor: theme.surface,
    paddingHorizontal: 14,
    minHeight: 36,
    justifyContent: 'center',
  },
  chipActive: { backgroundColor: theme.accent, borderColor: theme.accent },
  chipText: { color: theme.text, fontSize: 14, fontWeight: '500' },
  chipTextActive: { color: theme.onAccent, fontWeight: '700' },

  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  gridItem: { width: '47%', flexGrow: 1 },
  thumb: {
    aspectRatio: 1,
    borderRadius: 12,
    backgroundColor: theme.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  thumbText: { color: theme.accent, fontSize: 32 },

  profileCard: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: theme.onAccent, fontSize: 20, fontWeight: '800' },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 44,
  },
  settingLabel: { color: theme.text, fontSize: 16 },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.border,
    marginVertical: 8,
  },

  tabBar: {
    flexDirection: 'row',
    backgroundColor: theme.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.border,
    paddingTop: 8,
  },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 48 },
  tabIcon: { color: theme.textMuted, fontSize: 22 },
  tabLabel: { color: theme.textMuted, fontSize: 11, fontWeight: '600', marginTop: 2 },
  tabActive: { color: theme.accent },
});
