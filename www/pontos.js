// Pontos da rota Taubaté (SP) – Bambuí (MG), na ordem da viagem de ida.
// Origem: lista do mapa do Muse (6/dez/2026), conferida pelo Tito na estrada.
// lat/lon: posição APROXIMADA estimada pela cidade e pelo km. Quando o Tito
// passa no ponto e toca "Marcar aqui", o app grava a posição exata no celular.
// lat/lon = null: posição ainda desconhecida; o ponto não avisa até ser marcado.
// sentido: "ambos" | "ida" | "volta"
// situacao: "confirmado" | "a_confirmar" | "desativada"
window.PONTOS = [
  { n: 1, tipo: "cidade", nome: "Taubaté — início da rota", via: "SP-123", cidade: "Taubaté", sentido: "ambos", situacao: "confirmado", lat: -23.0260, lon: -45.5555 },
  { n: 2, tipo: "posto", nome: "Posto de Guarda — SP-123", via: "SP-123", cidade: "Pindamonhangaba (Piracuama)", nota: "Tem balança no local.", sentido: "ambos", situacao: "confirmado", lat: -22.8580, lon: -45.4680 },
  { n: 3, tipo: "camera", nome: "Câmera 40 km/h", via: "R. Gov. Carvalho Pinto", cidade: "Santo Antônio do Pinhal", limCam: 40, limCarro: 40, sentido: "ambos", situacao: "confirmado", lat: -22.8247, lon: -45.6631 },
  { n: 4, tipo: "radar", nome: "Radar 40 km/h", via: "Rod. Oswaldo Barbosa Guisardi", cidade: "Santo Antônio do Pinhal", limCam: 40, limCarro: 40, sentido: "ambos", situacao: "confirmado", lat: -22.8150, lon: -45.6800 },
  { n: 5, tipo: "balanca", nome: "Balança SP-042, km 168,5", via: "SP-042", km: 168.5, cidade: "São Bento do Sapucaí", nota: "Desativada — só referência.", sentido: "ambos", situacao: "desativada", lat: -22.7000, lon: -45.7150 },
  { n: 6, tipo: "radar", nome: "Radar MG-173, km 51,3", via: "MG-173", km: 51.3, cidade: "Gonçalves", sentido: "ambos", situacao: "a_confirmar", lat: -22.6590, lon: -45.8540 },
  { n: 7, tipo: "radar", nome: "Radar MG-173, km 73,7", via: "MG-173", km: 73.7, limCam: 60, limCarro: 60, sentido: "ambos", situacao: "confirmado", lat: -22.6100, lon: -45.8100 },
  { n: 8, tipo: "radar", nome: "Radar MG-173, km 76,0", via: "MG-173", km: 76.0, limCam: 60, limCarro: 60, sentido: "ambos", situacao: "confirmado", lat: -22.5950, lon: -45.8000 },
  { n: 9, tipo: "radar", nome: "Radar MG-173, km 87,7", via: "MG-173", km: 87.7, cidade: "Paraisópolis", limCam: 40, limCarro: 40, sentido: "ambos", situacao: "confirmado", lat: -22.5550, lon: -45.7800 },
  { n: 10, tipo: "radar", nome: "Radar MG-173, km 109,3", via: "MG-173", km: 109.3, cidade: "Cachoeira de Minas", limCam: 60, limCarro: 60, sentido: "ambos", situacao: "confirmado", lat: -22.3700, lon: -45.7800 },
  { n: 11, tipo: "radar", nome: "Radar BR-459, km 116,5", via: "BR-459", km: 116.5, limCam: 50, limCarro: 50, nota: "Só no sentido da volta.", sentido: "volta", situacao: "confirmado", lat: -22.3000, lon: -45.7350 },
  { n: 12, tipo: "pedagio", nome: "Pedágio BR-459, km 117,3", via: "BR-459", km: 117.3, cidade: "Santa Rita do Sapucaí", sentido: "ambos", situacao: "confirmado", lat: -22.2930, lon: -45.7330 },
  { n: 13, tipo: "radar", nome: "Radar BR-459, km 127,3", via: "BR-459", km: 127.3, limCam: 60, limCarro: 60, nota: "Não visto na ida — confirmar.", sentido: "ambos", situacao: "a_confirmar", lat: -22.2150, lon: -45.7300 },
  { n: 14, tipo: "balanca", nome: "Balança BR-381, km 844,5", via: "BR-381 Fernão Dias", km: 844.5, cidade: "São Sebastião da Bela Vista", nota: "Ativa, só na ida.", sentido: "ida", situacao: "confirmado", lat: -22.1050, lon: -45.7350 },
  { n: 15, tipo: "radar", nome: "Radar BR-381, km 145,8", via: "BR-381 Fernão Dias", km: 145.8, limCam: 60, limCarro: 80, sentido: "ambos", situacao: "confirmado", lat: null, lon: null },
  { n: 16, tipo: "pedagio", nome: "Pedágio São Gonçalo do Sapucaí", via: "BR-381 Fernão Dias", km: 805.2, cidade: "São Gonçalo do Sapucaí", sentido: "ambos", situacao: "confirmado", lat: -21.9000, lon: -45.6200 },
  { n: 17, tipo: "prf", nome: "Posto da PRF", via: "BR-381 Fernão Dias", nota: "Registrado em 6/dez às 15h23.", sentido: "ambos", situacao: "confirmado", lat: null, lon: null },
  { n: 18, tipo: "pedagio", nome: "Pedágio Carmo da Cachoeira", via: "BR-381 Fernão Dias", km: 735.5, cidade: "Carmo da Cachoeira", sentido: "ambos", situacao: "confirmado", lat: -21.4800, lon: -45.2500 },
  { n: 19, tipo: "radar", nome: "Radar BR-381, km 272,6", via: "BR-381 Fernão Dias", km: 272.6, limCam: 60, limCarro: 80, sentido: "ambos", situacao: "confirmado", lat: null, lon: null },
  { n: 20, tipo: "radar", nome: "Radar BR-381, km 274,1", via: "BR-381 Fernão Dias", km: 274.1, sentido: "ambos", situacao: "a_confirmar", lat: null, lon: null },
  { n: 21, tipo: "radar", nome: "Radar BR-381, km 287,8", via: "BR-381 Fernão Dias", km: 287.8, sentido: "ambos", situacao: "a_confirmar", lat: null, lon: null },
  { n: 22, tipo: "radar", nome: "Radar BR-381, km 315,4", via: "BR-381 Fernão Dias", km: 315.4, sentido: "ambos", situacao: "a_confirmar", lat: null, lon: null },
  { n: 24, tipo: "radar", nome: "Radar MG-235, km 75,2 — São Gotardo", via: "MG-235", km: 75.2, cidade: "São Gotardo", limCam: 60, limCarro: 60, nota: "Fonte: DER-MG. Posição estimada — confirme ou corrija ao passar.", sentido: "ambos", situacao: "a_confirmar", lat: -19.3050, lon: -46.0400 },
  { n: 25, tipo: "cidade", nome: "São Gotardo", via: "MG-235", cidade: "São Gotardo", sentido: "ambos", situacao: "confirmado", lat: -19.3110, lon: -46.0490 },
  { n: 23, tipo: "cidade", nome: "Bambuí — destino", via: "BR-354", cidade: "Bambuí", sentido: "ambos", situacao: "confirmado", lat: -20.0066, lon: -45.9772 }
];
