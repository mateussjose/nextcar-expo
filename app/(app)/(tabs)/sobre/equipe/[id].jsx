import { Image, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Back, Card, Heading, Page, Txt } from '../../../../../src/components/ui';
import { team } from '../../../../../src/constants/team';
export default function TeamMember() {
  const { id } = useLocalSearchParams();
  const member = team.find(item => item.id === id);
  return <Page><Back onPress={() => router.canGoBack() ? router.back() : router.replace('/sobre')} /><Heading kicker="NOSSA EQUIPE" title={member?.nome || 'Integrante não encontrado'} />{member && <Card><View style={{ alignItems: 'center', gap: 14, paddingVertical: 15 }}><Image source={member.foto} accessibilityLabel={`Foto de ${member.nome}`} style={{ width: 160, height: 160, borderRadius: 80 }} /><Txt style={{ fontWeight: '800', fontSize: 24, textAlign: 'center' }}>{member.nome}</Txt><Txt muted>Integrante do projeto Next</Txt></View><Txt>Participa da equipe do projeto acadêmico Next, desenvolvido na disciplina de Programação Web e Mobile.</Txt></Card>}</Page>;
}
