import { AppButton } from '@/components/app-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>いつでも{'\n'}なんでもクイズ</ThemedText>
      <ThemedText type="small" themeColor="textSecondary" style={styles.subtitle}>
        自分だけのクイズを作って挑戦しよう
      </ThemedText>

      <Link href="/make_junre" asChild>
        <AppButton title="✏️  ジャンル作成・選択" variant="primary" style={styles.button} />
      </Link>
      <Link href="/all_junre_test" asChild>
        <AppButton title="🎯  全ジャンルでクイズ" variant="secondary" style={styles.button} />
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.four,
    justifyContent: 'center',
    gap: Spacing.three,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    lineHeight: 42,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: Spacing.four,
  },
  button: {
    width: '100%',
  },
});
