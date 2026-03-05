import { useEffect, useState } from "react";
import { Text, View } from "react-native";

export default function Index() {
  const [results, setResults] = useState<any[]>([]);
  useEffect(() => {
    console.log("Entrar en pantalla");
    getPokemons();
  }, []);

  const getPokemons = async () => {
    "getPokemons";
    const URL = "https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0"; //aqui solo se guarda la dirrecion de la api
    const response = await fetch(URL); //aqui el fetch recibe los datos de
    const data = await response.json();
    console.log(data);
    setResults(data.results);
  };

  return (
    <View>
      <Text>{results[0]?.name}</Text>
      {results.map((item) => (
        <Text key={item.name}>{item.name}</Text>
      ))}
    </View>
  );
}
