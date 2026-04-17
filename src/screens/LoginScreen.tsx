import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useLogin } from '@src/queries/authQueries';
import { Button } from '@src/ui/Button';
import { Input } from '@src/ui/Input';
import { colors, spacing, borderRadius } from '@src/lib';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  const { mutate: login, isPending } = useLogin();

  const handleLogin = () => {
    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();
    if (!trimmedUsername || !trimmedPassword) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu');
      return;
    }

    login(
      { username: trimmedUsername, password: trimmedPassword },
      {
        onError: (error) => {
          const message = error.response?.data?.message || 'Đăng nhập thất bại. Vui lòng thử lại sau.';
          Alert.alert('Đăng nhập thất bại', message);
        },
      },
    
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top }]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Image
            source={require('@/assets/images/icon.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.title}>Chào mừng trở lại</Text>
          <Text style={styles.subtitle}>Đăng nhập để tiếp tục việc học</Text>
        </View>

        <View style={styles.form}>
          <Input
            label="Tên đăng nhập"
            placeholder="Nhập tên đăng nhập"
            keyboardType="default"
            autoCapitalize="none"
            value={username}
            onChangeText={setUsername}
            editable={!isPending}
          />
          
          <Input
            label="Mật khẩu"
            placeholder="Nhập mật khẩu"
            isPassword
            value={password}
            onChangeText={setPassword}
            editable={!isPending}
            onSubmitEditing={handleLogin}
          />

          <View style={styles.forgotPasswordContainer}>
            <Text style={styles.forgotPasswordText}>Quên mật khẩu?</Text>
          </View>

          <Button
            title="Đăng Nhập"
            onPress={handleLogin}
            isLoading={isPending}
            style={styles.loginButton}
          />

          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>Chưa có tài khoản? </Text>
            <Text style={styles.registerLink}>Đăng ký ngay</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.tertiary,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing['4xl'],
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: spacing.lg,
    borderRadius: borderRadius.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    color: colors.text.secondary,
  },
  form: {
    backgroundColor: colors.white,
    padding: spacing.xl,
    borderRadius: borderRadius['2xl'],
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  forgotPasswordContainer: {
    alignItems: 'flex-end',
    marginBottom: spacing.xl,
    marginTop: -spacing.sm,
  },
  forgotPasswordText: {
    color: colors.primary[600],
    fontSize: 14,
    fontWeight: '500',
  },
  loginButton: {
    marginBottom: spacing.lg,
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  registerText: {
    color: colors.text.secondary,
    fontSize: 14,
  },
  registerLink: {
    color: colors.primary[600],
    fontSize: 14,
    fontWeight: '600',
  },
});
