import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import {
  Provider as PaperProvider,
  DefaultTheme,
  Appbar,
  Avatar,
  Button,
  Card,
  Chip,
  Divider,
  FAB,
  HelperText,
  Text,
  TextInput,
  Snackbar,
} from "react-native-paper";

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: "#6200ee",
    accent: "#03dac4",
  },
};

// ── PÁGINA 1: HOME ──────────────────────────────────────────────
function HomeScreen({ onNavigate }) {
  const [chipSelected, setChipSelected] = useState(false);

  return (
    <ScrollView style={styles.screen}>
      <Appbar.Header>
        <Appbar.Content title="UI Kit App" subtitle="Página Inicial" />
      </Appbar.Header>

      {/* Perfil */}
      <Card style={styles.card}>
        <Card.Content style={styles.row}>
          <Avatar.Icon size={56} icon="account" />
          <View style={{ marginLeft: 16 }}>
            <Text variant="titleLarge">Olá, Estudante!</Text>
            <Text variant="bodyMedium">Programação Mobile</Text>
          </View>
        </Card.Content>
      </Card>

      {/* Chips */}
      <Card style={styles.card}>
        <Card.Title title="Tecnologias" />
        <Card.Content style={styles.row}>
          {["React Native", "Expo", "Paper"].map((label) => (
            <Chip
              key={label}
              style={{ marginRight: 8 }}
              onPress={() => setChipSelected(label)}
              selected={chipSelected === label}
            >
              {label}
            </Chip>
          ))}
        </Card.Content>
      </Card>

      {/* Botão de navegação */}
      <Button
        mode="contained"
        style={styles.button}
        onPress={() => onNavigate("form")}
        icon="arrow-right"
      >
        Ir para o Formulário
      </Button>
    </ScrollView>
  );
}

// ── PÁGINA 2: FORMULÁRIO ────────────────────────────────────────
function FormScreen({ onNavigate }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [senhaVisivel, setSenhaVisivel] = useState(false);
  const [snackVisible, setSnackVisible] = useState(false);

  const emailInvalido = email.length > 0 && !email.includes("@");

  function handleSubmit() {
    if (nome && email && senha && !emailInvalido) {
      setSnackVisible(true);
    }
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.screen}>
        <Appbar.Header>
          <Appbar.BackAction onPress={() => onNavigate("home")} />
          <Appbar.Content title="Formulário" subtitle="Cadastro" />
        </Appbar.Header>

        <Card style={styles.card}>
          <Card.Title title="Preencha seus dados" />
          <Card.Content>
            <TextInput
              label="Nome completo"
              value={nome}
              onChangeText={setNome}
              mode="outlined"
              left={<TextInput.Icon icon="account" />}
              style={styles.input}
            />

            <TextInput
              label="E-mail"
              value={email}
              onChangeText={setEmail}
              mode="outlined"
              keyboardType="email-address"
              autoCapitalize="none"
              left={<TextInput.Icon icon="email" />}
              style={styles.input}
              error={emailInvalido}
            />
            <HelperText type="error" visible={emailInvalido}>
              E-mail inválido — precisa conter @
            </HelperText>

            <TextInput
              label="Senha"
              value={senha}
              onChangeText={setSenha}
              mode="outlined"
              secureTextEntry={!senhaVisivel}
              left={<TextInput.Icon icon="lock" />}
              right={
                <TextInput.Icon
                  icon={senhaVisivel ? "eye-off" : "eye"}
                  onPress={() => setSenhaVisivel(!senhaVisivel)}
                />
              }
              style={styles.input}
            />

            <Divider style={{ marginVertical: 16 }} />

            <Button
              mode="contained"
              onPress={handleSubmit}
              icon="check"
              disabled={!nome || !email || !senha || emailInvalido}
            >
              Cadastrar
            </Button>

            <Button
              mode="outlined"
              onPress={() => onNavigate("home")}
              icon="arrow-left"
              style={{ marginTop: 8 }}
            >
              Voltar
            </Button>
          </Card.Content>
        </Card>
      </ScrollView>

      <FAB
        icon="home"
        style={styles.fab}
        onPress={() => onNavigate("home")}
        label="Home"
      />

      <Snackbar
        visible={snackVisible}
        onDismiss={() => setSnackVisible(false)}
        duration={3000}
        action={{ label: "OK", onPress: () => setSnackVisible(false) }}
      >
        ✅ Cadastro realizado com sucesso!
      </Snackbar>
    </View>
  );
}

// ── APP ROOT ────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");

  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        {page === "home" ? (
          <HomeScreen onNavigate={setPage} />
        ) : (
          <FormScreen onNavigate={setPage} />
        )}
      </PaperProvider>
    </SafeAreaProvider>
  );
}

// ── ESTILOS ─────────────────────────────────────────────────────
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f5f5f5" },
  card: { margin: 16, elevation: 3 },
  row: { flexDirection: "row", alignItems: "center", flexWrap: "wrap" },
  button: { margin: 16 },
  input: { marginBottom: 8 },
  fab: { position: "absolute", right: 16, bottom: 16 },
});
