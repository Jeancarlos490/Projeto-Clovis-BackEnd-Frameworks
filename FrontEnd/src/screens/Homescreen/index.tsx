import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, FlatList, ViewBase } from "react-native";
import { style } from "./style";
import { Report } from "../../types/Report"
import { enviarDenuncia as enviarApi, carregarDenuncias as carregarApi } from "../../services/api";

export default function Homescreen() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [reports, setReports] = useState<Report[]>([]);


  async function carregarDenuncias() {
    try {
      const data = await carregarApi();
      setReports(data);
    } catch {
      Alert.alert("Erro", "Não foi possível carregar as denúncias");
    }
  };

  async function enviarDenuncia() {
    try {
      await enviarApi(title, description, location);

      Alert.alert("Sucesso", "Denúncia enviada!");
      setTitle("");
      setDescription("");
      setLocation("");

      carregarDenuncias();
    } catch (e: any) {
      Alert.alert("Erro", e.message);
    }
  };

  return (
    <View style={style.container}>
      <View style={style.Boxmid}>
        <Text style={style.AppTitle}>Enviar denúncia</Text>

        <TextInput
          placeholder="Título"
          value={title}
          onChangeText={setTitle}
          style={style.TextBox} />
        <TextInput
          placeholder="Descrição"
          value={description}
          onChangeText={setDescription}
          style={style.TextBox} />
        <TextInput
          placeholder="Local"
          value={location}
          onChangeText={setLocation}
          style={style.TextBox} />

        <TouchableOpacity
          style={style.SendButton}
          onPress={enviarDenuncia}>
          <Text style={style.SendButtonText}>
            Enviar
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList<Report>
        data={reports}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={style.ListBox}>
            <Text style={style.itemTitle}>{item.title}</Text>
            <Text>{item.description}</Text>
            <Text style={{ fontSize: 12, color: "#555" }}>{item.location}</Text>
            <Text style={{ fontSize: 10, color: "#777" }}>{item.date}</Text>
          </View>
        )}
      />
    </View>
  );
}
