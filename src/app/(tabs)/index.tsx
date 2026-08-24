import { ThemedText } from '@/components/themed-text';
import { Link } from 'expo-router';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container} >
      <ThemedText style={styles.title}>いつでも・なんでもクイズ</ThemedText>
      <Link href="/make_junre" asChild>
        <TouchableOpacity style={styles.Buttons} >
            <ThemedText style={styles.Buttontext}> ジャンル選択,作成</ThemedText>
        </TouchableOpacity>
      </Link>
      <Link href="/all_junre_test" asChild>
        <TouchableOpacity style={styles.Buttons} >
            <ThemedText style={styles.Buttontext}> 全ジャンルでクイズ</ThemedText>
        </TouchableOpacity>
      </Link>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 50,
  },
  Buttons: {
    alignItems: 'center',
  },
  Buttontext: {
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
  },
});
