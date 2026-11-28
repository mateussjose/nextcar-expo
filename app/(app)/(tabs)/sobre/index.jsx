import { Image, Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Card, Heading, Page, Txt } from '../../../../src/components/ui';
import { team } from '../../../../src/constants/team';
import { colors } from '../../../../src/constants/theme';
export default function About() {
  return <Page><Heading kicker="CONHEÇA A NEXT" title="Sobre" subtitle="Projeto da disciplina de Programação Web e Mobile." /><Card><Image source={require('../../../../assets/images/logo-next.jpg')} style={{ width: '100%', height: 135, borderRadius: 10 }} resizeMode="contain" /><Txt style={{ fontSize: 20, fontWeight: '800' }}>Next • Gestão automotiva</Txt><Txt>O sistema Next foi desenvolvido para gerenciar e vender carros seminovos, facilitando o controle do estoque, das reservas e das negociações.</Txt><Txt muted>Versão mobile: Expo, React Native, Expo Router, Zustand e Back4App (Parse Server).</Txt></Card><Heading title="Nossa equipe" subtitle="Toque em um integrante para abrir seu perfil." />{team.map(member => <Pressable key={member.id} accessibilityRole="button" accessibilityLabel={`Abrir perfil de ${member.nome}`} onPress={() => router.push({ pathname: '/sobre/equipe/[id]', params: { id: member.id } })}><Card><View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}><Image source={member.foto} style={{ width: 62, height: 62, borderRadius: 31 }} /><View style={{ flex: 1, gap: 4 }}><Txt style={{ fontWeight: '800' }}>{member.nome}</Txt><Txt muted>Integrante do projeto</Txt></View><Ionicons name="chevron-forward" size={22} color={colors.accent} /></View></Card></Pressable>)}</Page>;
}
