import { router } from 'expo-router';
import { Button, Heading, Page } from '../src/components/ui';
export default function NotFound() { return <Page><Heading title="Página não encontrada" /><Button title="Voltar ao início" onPress={() => router.replace('/')} /></Page>; }
