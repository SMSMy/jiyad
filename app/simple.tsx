import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import { SimpleHome } from '../components/simple/SimpleHome';

/** Jiyad's default senior-friendly Simple Mode screen. */
export default function SimpleScreen() {
  const params = useLocalSearchParams<{ url?: string }>();
  const initialUrl = typeof params.url === 'string' ? params.url : undefined;
  return <SimpleHome key={initialUrl ?? 'default'} initialUrl={initialUrl} />;
}
