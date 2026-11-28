# NEXT — Gestão automotiva (Expo)

Migração do front-end web Next.js para React Native com Expo. O Cloud Code original do Back4App é distribuído separadamente. Os dados do aplicativo são reais, vindos das funções desse backend; não há banco de dados simulado.

## Executar

Pré-requisitos: Node.js 22.13.0 ou superior, npm e Expo Go compatível com **SDK 58** ou um emulador/build de desenvolvimento compatível.

```bash
npm install
npx expo install --fix
npx expo-doctor
npx expo start --clear --tunnel
```

Escaneie o QR Code no Expo Go (celular e computador na mesma rede). Se a rede local impedir a conexão, tente `npx expo start --tunnel`. Para web, use `npm run web`. Para Android, use `npm run android` com emulador configurado; para iOS, `npm run ios` com simulador configurado em macOS. Se o Expo Go instalado não suportar o SDK 58, use uma versão/build compatível, consulte https://expo.dev/go ou atualize o projeto seguindo o guia de upgrade oficial. O SDK 58 utiliza React Native 0.88.1 e React 19.3.0.

### Back4App

O `.env.local` foi migrado do front-end original, alterando os prefixos `NEXT_PUBLIC_` para `EXPO_PUBLIC_`. Contém somente configuração pública de cliente (Application ID, JavaScript Key e URL). Não publique Master Key ou credenciais privadas no app. O arquivo está no `.gitignore`.

Se precisar trocar de instância, copie `.env.example` para `.env.local` e preencha os dados da sua aplicação em App Settings > Security & Keys, no Back4App. Reinicie o Expo após mudanças.

```dotenv
EXPO_PUBLIC_PARSE_APP_ID=seu_app_id
EXPO_PUBLIC_PARSE_JS_KEY=sua_javascript_key
EXPO_PUBLIC_PARSE_SERVER_URL=https://parseapi.back4app.com
```

O servidor deve ter o Cloud Code de `main.js` do ZIP separado do back-end implantado. Se o projeto Back4App original já estiver funcionando com essas funções, não é necessário executar outro servidor local nem modificar o Cloud Code. O ZIP separado do back-end é uma cópia do código fornecido, não um servidor Node autônomo. Para outra instância, faça deploy do Cloud Code usando o painel do Back4App e configure as classes/permissões correspondentes.

## Estrutura

`app/` (rotas), `src/` (componentes, serviços e estado), `assets/` (imagens), `tests/` (testes), `package.json` e `app.json` na raiz deste projeto. O back-end está no ZIP separado.

## Requisitos atendidos no código

| Requisito | Implementação |
| --- | --- |
| Expo Router | Rotas baseadas em arquivos, grupos de autenticação e navegação por abas |
| Estado global | `authStore.js` e `dataStore.js` com Zustand; sessão, dados, carregamento e erros |
| Home, Sobre e integrante | Home com indicadores reais; Sobre com cinco perfis dinâmicos, nomes e fotos originais |
| Interação | TextInput, botões, filtros, seletores por status/pagamento, confirmação de exclusão |
| CRUD completo | `Vehicle`: `createVehicle`, `listVehicles`, `updateVehicle`, `deleteVehicle` |
| Exibição de outra entidade | `Sale` via `listSales` e `_User` via `listUsers` |
| Relacionamento | `Sale.veiculo` é um ponteiro Parse para `Vehicle`, incluído no resultado de `listSales`; botão abre o veículo pelo ID |
| Login, logout, signup | Parse.User.logIn, Parse.User.logOut e Cloud Function `registerUser`; restauração de sessão via armazenamento assíncrono no mobile |
| Estilização | StyleSheet do React Native, paleta escura e vermelha e imagens do projeto original |

### Contrato com o backend

| Operação | Chamada | Parâmetros |
| --- | --- | --- |
| Criar conta | `registerUser` | nome, email, senha |
| Entrar/sair | SDK Parse.User | email (username), senha / sessão |
| Listar veículos | `listVehicles` | nenhum (busca e filtro feitos no app) |
| Criar veículo | `createVehicle` | marca, modelo, ano, preco, tipo, tipoPreco, status |
| Editar veículo | `updateVehicle` | vehicleId e campos do formulário |
| Excluir veículo | `deleteVehicle` | vehicleId |
| Reservar | `reserveVehicle` | vehicleId |
| Cancelar reserva | `cancelReservation` | vehicleId |
| Registrar venda | `registerSale` | vehicleId, consultor, valorFinal |
| Histórico | `listSales` | nenhum |
| Usuários | `listUsers` | nenhum |
| Indicadores | `dashboardStats` | nenhum |

O app usa a sessão atual do SDK nas Cloud Functions que exigem login. Não armazena senha no Zustand. O SDK guarda a sessão em AsyncStorage no dispositivo e no armazenamento padrão do SDK no navegador. Não se solicita cargo no cadastro: o padrão do backend é Consultor. O status Vendido é atribuído pelo registro de venda; a interface não permite excluir/editar veículos vendidos.

## Roteiro de demonstração/teste manual

Use uma instância de teste do Back4App para não alterar estoque real.

1. Abrir o aplicativo, cadastrar uma conta de teste e verificar se entra na Home. Sair e entrar novamente com a mesma conta.
2. Abrir Veículos e cadastrar um veículo de teste com todos os campos válidos.
3. Buscar pela marca e filtrar por Disponível. Abrir os detalhes, editar o preço e verificar a alteração.
4. Reservar o veículo, verificar o filtro Reservado e cancelar a reserva.
5. Excluir o veículo de teste e confirmar que desapareceu da lista. Isso conclui o CRUD.
6. Criar outro veículo de teste e registrar uma venda. Conferir o status Vendido e abrir Vendas. O cartão exibe consultor, valor final e veículo relacionado; o botão navega até o veículo.
7. Abrir Usuários e conferir a conta cadastrada; abrir Sobre e os cinco perfis dos integrantes.
8. Verificar indicadores atualizados, fechar e reabrir o app para confirmar a restauração da sessão e fazer logout para verificar a proteção das rotas.

Testes locais de funções puras (sem dependências externas):

```bash
npm test
```

## Limitações e decisões da migração

- O front-end original chamava `createUser`, `updateUserRole` e `deleteUser`, mas essas funções **não existem** no Cloud Code enviado. A tela Usuários lista usuários e o cadastro funciona via `registerUser`; não foram inventadas chamadas inexistentes para administrar usuários. Isso não impede o CRUD completo de Vehicle exigido.
- O código original permite leitura pública de `listVehicles`, `listSales` e `dashboardStats` no servidor e algumas operações com Master Key são autorizadas apenas pela presença de sessão. O cadastro original também aceita parâmetro `role` e `listUsers` expõe e-mails a usuários autenticados. Essas regras foram preservadas para compatibilidade; a proteção de rotas do app não substitui regras de autorização do servidor. Para produção, revise CLPs, ACLs, validações de cargo no servidor, proteção de dados e consistência de vendas concorrentes, e considere armazenamento seguro de sessão no mobile. Não exponha uma Master Key no cliente.
- O backend tem limites de 1000 registros por consulta; o app preserva esse contrato e usa filtro local sobre os veículos retornados. Não foi acrescentada paginação no servidor.
- Não foi possível baixar dependências no ambiente de criação (falha de DNS no npm) nem executar um emulador ou testar a instância Back4App. Foram feitos testes unitários da validação/filtros e checagens estáticas de sintaxe e arquivos. Execute o roteiro acima para validar a integração real. Não há package-lock.json gerado nesta migração; `npm install` o cria.
- Não foram incluídos números de matrícula dos integrantes na interface, pois não são necessários para o requisito da tela de equipe. As fotos e nomes vêm dos arquivos originais.

Referências: https://docs.expo.dev/router/installation/ • https://expo.dev/changelog/sdk-58 • https://docs.parseplatform.org/js/guide/

## Atualização SDK 58

Versões nativas alinhadas à lista oficial https://raw.githubusercontent.com/expo/expo/sdk-58/packages/expo/bundledNativeModules.json. Parse e Zustand atualizados. O registro npm não estava acessível no ambiente de preparação; a instalação, a resolução transitiva e o Expo Go não foram testados. Execute os comandos acima antes de testar no celular. O back-end existente deve ser mantido; confirme também a compatibilidade do Parse SDK 8 com a versão do Parse Server no Back4App.
