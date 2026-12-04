/* Catálogo de produtos: fonte única dos dados (cartões, página de produto, carrinho). */
const PRODUCTS = [
{
    "id": 1,
    "cat": "mtb",
    "price": 12890,
    "old": 14990,
    "name": "Veloce Trail X-Pro Carbon",
    "label": "Mountain Bike",
    "specs": "Quadro Carbono T800 • Suspensão RockShox 140mm • Shimano Deore XT 12v",
    "sizes": [
    "S",
    "M",
    "L",
    "XL"
    ],
    "badge": "Destaque",
    "img": "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7",
    "alt": "Bicicleta Veloce Trail X-Pro Carbon preta e laranja",
    "spec": {
        "title": "Veloce Trail X-Pro Carbon",
        "weight": "11,4 kg",
        "frame": "Fibra de Carbono Toray T800 com cabeamento interno",
        "suspension": "RockShox Pike Select+ 140mm Air",
        "groupset": "Shimano Deore XT M8100 12 velocidades (10-51D)",
        "brakes": "Freios a disco hidráulicos Shimano XT 4 pistões"
    }
},
{
    "id": 2,
    "cat": "speed",
    "price": 16490,
    "old": 18500,
    "name": "Veloce AeroCarbon RS",
    "label": "Speed / Estrada",
    "specs": "Quadro Aero Carbono • Grupo Shimano 105 Di2 Eletrônico • Freios Hidráulicos",
    "sizes": [
    "52",
    "54",
    "56"
    ],
    "badge": "Novo",
    "img": "https://images.unsplash.com/photo-1511994298241-608e28f14fde",
    "alt": "Bicicleta Speed Veloce AeroCarbon RS",
    "spec": {
        "title": "Veloce AeroCarbon RS",
        "weight": "7,6 kg",
        "frame": "Carbono Aero HM certificado UCI",
        "suspension": "Garfo rígido Full Carbon Aero",
        "groupset": "Shimano 105 Di2 R7150 Eletrônico 24v",
        "brakes": "Shimano 105 Hidráulico Rotores Ice-Tech 160mm"
    }
},
{
    "id": 3,
    "cat": "urbana",
    "price": 8490,
    "old": 9800,
    "name": "Veloce E-City Volt 500W",
    "label": "Urbana & E-Bike",
    "specs": "Motor Central 500W • Bateria Lítio 48V (90km) • Bagageiro e Painel LCD",
    "sizes": [
    "Único Ajustável"
    ],
    "badge": "Eco-Mobilidade",
    "img": "https://images.unsplash.com/photo-1571068316344-75bc76f77890",
    "alt": "Bicicleta Elétrica Urbana Veloce E-City Volt",
    "spec": {
        "title": "Veloce E-City Volt 500W",
        "weight": "19,8 kg",
        "frame": "Alumínio 6061 Step-Thru com bateria integrada",
        "suspension": "Garfo hidráulico urbano 65mm com trava",
        "groupset": "Shimano Altus 8v + Assistência Elétrica 5 níveis",
        "brakes": "Disco Hidráulico Tektro com sensor de corte de motor"
    }
},
{
    "id": 4,
    "cat": "mtb",
    "price": 2990,
    "old": 3600,
    "name": "Veloce Peak Alumínio 6061",
    "label": "Mountain Bike",
    "specs": "Alumínio Hidroformado • Trava no Guidão • Shimano Altus 24v • Aro 29",
    "sizes": [
    "S",
    "M",
    "L"
    ],
    "badge": "",
    "img": "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0",
    "alt": "Bicicleta Mountain Bike Veloce Peak Alumínio",
    "spec": {
        "title": "Veloce Peak Alumínio 6061",
        "weight": "13,9 kg",
        "frame": "Alumínio 6061 T6 Hidroformado",
        "suspension": "SR Suntour XCM 100mm com trava remota",
        "groupset": "Shimano Altus 24 velocidades",
        "brakes": "Disco Hidráulico Shimano MT200"
    }
},
{
    "id": 5,
    "cat": "speed",
    "price": 7290,
    "old": 8200,
    "name": "Veloce Strada Endurance",
    "label": "Speed / Estrada",
    "specs": "Garfo em Carbono • Grupo Shimano Tiagra 20v • Geometria Conforto",
    "sizes": [
    "50",
    "52",
    "54"
    ],
    "badge": "",
    "img": "https://images.unsplash.com/photo-1505705694340-019e1e335916",
    "alt": "Bicicleta Speed Veloce Strada Endurance",
    "spec": {
        "title": "Veloce Strada Endurance",
        "weight": "8,9 kg",
        "frame": "Alumínio Ultralight com geometria Endurance",
        "suspension": "Garfo em Fibra de Carbono",
        "groupset": "Shimano Tiagra 4700 20 velocidades",
        "brakes": "Disco mecânico TRP Spyre"
    }
},
{
    "id": 6,
    "cat": "urbana",
    "price": 2490,
    "old": 2950,
    "name": "Veloce Commuter Classic 7v",
    "label": "Urbana & E-Bike",
    "specs": "Quadro Aço Chromoly • 7 Velocidades Shimano • Bagageiro e Para-lamas",
    "sizes": [
    "M",
    "L"
    ],
    "badge": "Urbana",
    "img": "https://images.unsplash.com/photo-1485965120184-e220f721d03e",
    "alt": "Bicicleta Urbana Veloce Commuter Classic",
    "spec": {
        "title": "Veloce Commuter Classic 7v",
        "weight": "12,8 kg",
        "frame": "Aço Chromoly 4130 leve e absorvedor de impactos",
        "suspension": "Garfo rígido urbano",
        "groupset": "Shimano Tourney TX 7 velocidades",
        "brakes": "V-Brake Alumínio de alta precisão"
    }
}
];
