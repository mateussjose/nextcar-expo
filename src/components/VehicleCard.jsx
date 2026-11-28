
import { View } from 'react-native';
import { Button, Card, Status, Txt } from './ui';
import { money } from '../utils/vehicle.mjs';

export default function VehicleCard({ vehicle, onPress }) {
  return (
    <Card>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
        <View style={{ flex: 1, gap: 4 }}>
          <Status value={vehicle.status} />
          <Txt style={{ fontWeight: '800', fontSize: 19 }}>
            {vehicle.marca} {vehicle.modelo}
          </Txt>
          <Txt muted>{vehicle.ano} • {vehicle.tipo}</Txt>
        </View>
      </View>

      <Txt style={{ fontSize: 22, fontWeight: '800' }}>
        {money(vehicle.preco)}
      </Txt>

      <Txt muted>{vehicle.tipoPreco}</Txt>

      <Button
        title="Ver detalhes"
        icon="arrow-forward"
        secondary
        onPress={onPress}
      />
    </Card>
  );
}
