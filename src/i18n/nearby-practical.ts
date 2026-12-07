import type { Locale } from './config';
import { places } from './nearby';

type PlaceId = (typeof places)[number][0];
type Localized = Record<Locale, string>;
type Kind = 'reserve' | 'museum' | 'chapel' | 'beach' | 'waterfall' | 'viewpoint' | 'public' | 'studio';

export const placeKinds: Record<PlaceId, Kind> = {
  "mirador-penon-colorado": "viewpoint",
  "mirador-cabeza-del-indio": "viewpoint",
  "cascada-del-aguilucho": "waterfall",
  "arroyo-papagayos": "reserve",
  "parque-yucat": "museum",
  "los-siete-saltos": "waterfall",
  "balneario-papagayos": "beach",
  "capilla-san-pedro-papagayos": "chapel",
  "mirador-del-tala-caido": "viewpoint",
  "salto-del-tabaquillo": "waterfall",
  "biblioteca-leopoldo-lugones": "museum",
  "parque-recreativo": "public",
  "santuario-medalla-milagrosa": "chapel",
  'viejo-molino': 'reserve',
  'museo-lolma': 'museum',
  'mogote-bayo': 'reserve',
  'bajo-de-veliz': 'reserve',
  'capilla-del-rosario': 'chapel',
  'casa-del-poeta-aguero': 'museum',
  'casa-museo-palmira-scrosoppi': 'museum',
  'balneario-el-talar': 'beach',
  'dique-piscu-yaco': 'beach',
  'plaza-sobremonte': 'public',
  'museo-kurteff': 'museum',
  'casa-del-bicentenario': 'museum',
  'algarrobo-abuelo': 'public',
  'mirador-del-sol': 'viewpoint',
  'filo-serrano': 'viewpoint',
  'balneario-rincon': 'beach',
  'arroyo-pasos-malos': 'reserve',
  'cascada-olvidada': 'waterfall',
  'cascada-esmeralda': 'waterfall',
  'chorro-san-ignacio': 'waterfall',
  'monasterio-de-belen': 'chapel',
  'capilla-sagrada-familia': 'chapel',
  'reloj-solar-ojo-del-tiempo': 'public',
  'arena-arte': 'studio',
  'casa-emaus': 'studio',
  'la-celina': 'studio',
  'las-casitas-diseno': 'studio',
  'mechon-atelier': 'studio',
  'melina-romero-gres': 'studio',
  'mutuo-atelier': 'studio',
  'umbral-arte-ceramica': 'studio',
};

type Practical = {
  kind: string;
  when: string;
  costs: string;
  question: string;
  advice: string;
};

export const practicalByKind: Record<Kind, Record<Locale, Practical>> = {
  "reserve": {
    "es": {"kind":"Área natural o paseo ribereño","when":"Salí con luz de día y dejá margen para regresar antes del cierre del acceso.","costs":"Revisá por separado el ingreso, el estacionamiento y el servicio de guía.","question":"¿Qué llevo para caminar?","advice":"Llevá agua y calzado con agarre. Elegí la distancia al entrar y regresá por el sendero habilitado."},
    "en": {"kind":"Nature area or streamside walk","when":"Set out in daylight and leave enough time to return before the entrance closes.","costs":"Check entry, parking and guiding charges separately.","question":"What should I bring for the walk?","advice":"Bring water and shoes with grip. Choose your distance at the entrance and return on the designated trail."},
    "zh": {"kind":"自然区域或溪边游览点","when":"白天出发，给返程留足时间，并在入口关闭前返回。","costs":"分别了解入场、停车和向导服务费用。","question":"徒步需要带什么？","advice":"带水并穿防滑鞋。在入口选好路线长度，沿开放步道返回。"},
    "it": {"kind":"Area naturale o passeggiata lungo il torrente","when":"Parti con la luce del giorno e lascia tempo per rientrare prima della chiusura dell’accesso.","costs":"Controlla separatamente ingresso, parcheggio e servizio guida.","question":"Cosa porto per camminare?","advice":"Porta acqua e scarpe con buona aderenza. Scegli la distanza all’ingresso e torna sul sentiero autorizzato."}
  },
  "museum": {
    "es": {"kind":"Museo o centro cultural","when":"Consultá la agenda de salas y talleres para elegir el mejor momento de visita.","costs":"Consultá el ingreso de la muestra o la inscripción al taller que querés visitar.","question":"¿Se pueden fotografiar las obras?","advice":"Preguntá al personal de sala antes de sacar fotos y respetá la indicación de cada muestra."},
    "en": {"kind":"Museum or cultural centre","when":"Check the exhibition and workshop schedule to choose when to visit.","costs":"Check admission for your exhibition or registration for the workshop you want to attend.","question":"Can I photograph the exhibits?","advice":"Ask gallery staff before taking pictures and follow the rules for each exhibition."},
    "zh": {"kind":"博物馆或文化场馆","when":"先看展览和工作坊安排，再选择参观时段。","costs":"分别查询展览门票或工作坊报名方式。","question":"展品可以拍照吗？","advice":"先问展厅工作人员，并遵守当期展览的拍摄规定。"},
    "it": {"kind":"Museo o centro culturale","when":"Consulta il calendario di mostre e laboratori per scegliere quando andare.","costs":"Controlla l’ingresso alla mostra o l’iscrizione al laboratorio che ti interessa.","question":"Si possono fotografare le opere?","advice":"Chiedi al personale prima di fotografare e segui le regole della mostra."}
  },
  "chapel": {
    "es": {"kind":"Patrimonio religioso","when":"Planificá la visita interior alrededor de las celebraciones y usá el exterior como primera parada.","costs":"Consultá al recinto para visitas organizadas; si hay oficios, dejá el recorrido interior para después.","question":"¿Cómo visito el interior durante una celebración?","advice":"Dejá libre la entrada y volvé después de la ceremonia para recorrer el interior."},
    "en": {"kind":"Religious heritage","when":"Plan an interior visit around services and begin outside.","costs":"Ask the venue about organised visits. If a service is underway, save the interior for later.","question":"What if a service is underway when I arrive?","advice":"Keep the entrance clear and return after the ceremony to see the interior."},
    "zh": {"kind":"宗教文化遗产","when":"先看外部建筑，再按礼拜安排选择入内时段。","costs":"团体参观可向场所咨询。遇有仪式时，改在仪式结束后入内。","question":"碰到礼拜怎样参观？","advice":"让出入口，等仪式结束后再进堂参观。"},
    "it": {"kind":"Patrimonio religioso","when":"Organizza la visita interna in base alle celebrazioni e comincia dall’esterno.","costs":"Chiedi alla struttura per le visite organizzate. Durante una funzione rimanda la visita interna.","question":"Cosa faccio se all’arrivo c’è una funzione?","advice":"Lascia libero l’ingresso e torna dopo la cerimonia per visitare l’interno."}
  },
  "beach": {
    "es": {"kind":"Balneario o embalse recreativo","when":"Planificá la visita de día y consultá la apertura del sector de baño antes de salir.","costs":"Distinguí el acceso del uso de piletas, estacionamiento, camping y alquileres.","question":"¿Puedo entrar al agua en cualquier sector?","advice":"Usá el sector señalizado cuando esté habilitado y mantené a los niños a la vista."},
    "en": {"kind":"Swimming complex or recreational reservoir","when":"Plan a daylight visit and check the bathing area’s opening before you leave.","costs":"Check entry separately from pools, parking, camping and equipment hire.","question":"Can I swim anywhere?","advice":"Use the marked bathing zone when it is open and keep children in sight."},
    "zh": {"kind":"浴场或休闲水库","when":"安排白天到访，出发前查看浴场何时开放。","costs":"分开了解入场、泳池、停车、露营和租赁费用。","question":"哪里都能下水吗？","advice":"只在开放时进入有标识的游泳区，带孩子时保持视线照看。"},
    "it": {"kind":"Balneario o bacino ricreativo","when":"Organizza la visita di giorno e controlla prima l’apertura dell’area balneare.","costs":"Distingui l’ingresso da piscine, parcheggio, campeggio e noleggi.","question":"Posso fare il bagno ovunque?","advice":"Usa la zona segnalata quando è aperta e tieni i bambini a vista."}
  },
  "waterfall": {
    "es": {"kind":"Cascada con acceso a pie","when":"Reservá horas de luz para el regreso y consultá el estado del sendero antes de salir.","costs":"Revisá si el acceso, el estacionamiento o el guía se abonan por separado.","question":"¿Conviene salir justo después de una tormenta?","advice":"Preguntá por el estado del cauce antes de iniciar la caminata. Evitá cruzarlo si creció o si el acceso está cerrado."},
    "en": {"kind":"Waterfall reached on foot","when":"Leave daylight for the return and check trail conditions before leaving.","costs":"Check whether entry, parking or guiding are charged separately.","question":"Should I set out just after a storm?","advice":"Ask about stream conditions before starting. Avoid crossing if the water has risen or the access is closed."},
    "zh": {"kind":"需步行到达的瀑布","when":"给返程预留白天时段，出发前了解步道状况。","costs":"分别查看入场、停车或向导是否收费。","question":"雷雨刚过适合出发吗？","advice":"上步道前先了解水位。溪水上涨或入口关闭时不要涉水。"},
    "it": {"kind":"Cascata raggiungibile a piedi","when":"Lascia luce per il ritorno e controlla lo stato del sentiero prima di partire.","costs":"Verifica se accesso, parcheggio o guida si pagano a parte.","question":"Conviene partire subito dopo un temporale?","advice":"Chiedi com’è il torrente prima di partire. Evita di attraversarlo se è in piena o se l’accesso è chiuso."}
  },
  "viewpoint": {
    "es": {"kind":"Mirador serrano","when":"Elegí horas de luz y buena visibilidad para apreciar el valle.","costs":"Consultá por separado el acceso vehicular y los servicios de aventura.","question":"¿Dónde me detengo para sacar fotos?","advice":"Usá el acceso y las áreas de observación. Reservá las curvas del camino para el tránsito."},
    "en": {"kind":"Mountain viewpoint","when":"Choose daylight and good visibility for views of the valley.","costs":"Check vehicle entry and adventure activities separately.","question":"Where should I stop for photos?","advice":"Use the entrance and designated viewing areas. Keep bends in the road clear for traffic."},
    "zh": {"kind":"山地观景台","when":"选白天能见度好的时段看河谷。","costs":"车辆入场和探险项目的收费分别查询。","question":"在哪里停车拍照合适？","advice":"在入口和指定观景区停留，把弯道留给通行车辆。"},
    "it": {"kind":"Belvedere montano","when":"Scegli ore di luce e buona visibilità per vedere la valle.","costs":"Controlla separatamente accesso veicolare e attività avventura.","question":"Dove mi fermo per fotografare?","advice":"Usa l’accesso e le aree panoramiche. Lascia libere le curve della strada."}
  },
  "public": {
    "es": {"kind":"Espacio público o monumento","when":"Elegí luz de día si querés ver inscripciones, detalles y el entorno.","costs":"Consultá por separado si alguna actividad organizada requiere inscripción.","question":"¿Puedo hacer una visita corta?","advice":"Empezá desde el acceso que muestra el mapa, recorré el perímetro y continuá con la siguiente parada del circuito."},
    "en": {"kind":"Public space or monument","when":"Choose daylight for inscriptions, details and the setting.","costs":"Check separately whether an organised activity needs registration.","question":"Can I make this a short stop?","advice":"Start at the map entrance, walk the perimeter and carry on to the next stop on the route."},
    "zh": {"kind":"公共空间或纪念地标","when":"选白天看铭文、构件和周围环境。","costs":"参加有组织的活动时，另查是否需要报名。","question":"可以只安排短暂停留吗？","advice":"从地图所示入口出发，绕开放区域观察后继续同线路下一站。"},
    "it": {"kind":"Spazio pubblico o monumento","when":"Scegli la luce del giorno per leggere iscrizioni, dettagli e contesto.","costs":"Controlla a parte se un’attività organizzata richiede iscrizione.","question":"Posso fare una sosta breve?","advice":"Parti dall’accesso indicato sulla mappa, percorri il perimetro e continua verso la prossima tappa."}
  },
  "studio": {
    "es": {"kind":"Galería, taller o tienda de diseño","when":"Coordiná el horario con el espacio, especialmente si querés hablar con el artista.","costs":"Preguntá por separado por visita, inscripción a talleres y precios de las piezas.","question":"¿Puedo entrar al área de trabajo del artista?","advice":"Preguntá antes de pasar. La zona de venta y la mesa de trabajo pueden tener accesos distintos."},
    "en": {"kind":"Gallery, studio or design shop","when":"Arrange a time with the venue, especially if you would like to speak with the artist.","costs":"Ask separately about visits, workshop registration and the prices of pieces.","question":"Can I enter the artist’s work area?","advice":"Ask before going in. The sales area and workbench may have different access rules."},
    "zh": {"kind":"画廊、工作室或设计店","when":"先和场地约时间，想与艺术家交流尤其适合预约。","costs":"分别询问参观、工作坊报名和作品价格。","question":"可以进入艺术家的工作区吗？","advice":"进入前先问工作人员。销售区和制作区的开放规则可能不同。"},
    "it": {"kind":"Galleria, laboratorio o negozio di design","when":"Concorda l’orario con lo spazio, soprattutto se vuoi parlare con l’artista.","costs":"Chiedi separatamente per la visita, l’iscrizione ai laboratori e il prezzo dei pezzi.","question":"Posso entrare nell’area di lavoro?","advice":"Chiedi prima di entrare. Vendita e laboratorio possono avere accessi diversi."}
  },
};

export const itineraryAdvice = {
  "centro-historico": [
    [
      "Desde Plaza Sobremonte seguí a pie hacia Poeta Agüero y avenida del Sol.",
      "Elegí el centro histórico si querés hacer las visitas a pie y volver al alojamiento entre paradas."
    ],
    [
      "Walk from Plaza Sobremonte toward Poeta Agüero and Avenida del Sol.",
      "Stay in the old town to visit on foot and return to your accommodation between stops."
    ],
    [
      "从索夫雷蒙特广场沿市区道路步行到诗人阿圭罗街和太阳大道。",
      "住老城适合步行游览，景点之间也方便回住宿处休息。"
    ],
    [
      "Da Plaza Sobremonte prosegui a piedi verso Poeta Agüero e Avenida del Sol.",
      "Soggiorna nel centro storico per muoverti a piedi e rientrare tra una tappa e l’altra."
    ]
  ],
  "piedra-blanca": [
    [
      "El Merlino señalizado Piedra Blanca sale de la Terminal Vieja hacia El Viejo Molino, Museo Lolma y Algarrobo Abuelo. Consultá la parada más cercana para Casa del Bicentenario.",
      "Elegí Piedra Blanca si la prioridad es el paseo junto al arroyo, o el centro de Merlo para usar el colectivo."
    ],
    [
      "El Merlino marked Piedra Blanca leaves Terminal Vieja for El Viejo Molino, Museo Lolma and Algarrobo Abuelo. Ask for the closest stop to Casa del Bicentenario.",
      "Choose Piedra Blanca for the streamside walk, or central Merlo if you plan to take the bus."
    ],
    [
      "从旧客运站搭乘标有 Piedra Blanca 的 El Merlino 巴士，可去旧磨坊、洛尔马博物馆和古角豆树。前往二百周年文化馆可询问最近一站。",
      "优先走溪边步道可住彼德拉布兰卡，主要搭巴士可住梅尔洛中心。"
    ],
    [
      "El Merlino con cartello Piedra Blanca parte dalla Terminal Vieja per El Viejo Molino, Museo Lolma e Algarrobo Abuelo. Chiedi la fermata per Casa del Bicentenario.",
      "Scegli Piedra Blanca per il torrente oppure il centro di Merlo per prendere l’autobus."
    ]
  ],
  "corredor-sur": [
    [
      "Bajá por la RP 1 y localizá el desvío exacto de cada parada. En verano, consultá en Terminal Nueva el servicio turístico a Los Molles, Villa Elena, Piscu Yaco y San Ignacio.",
      "Los Molles o Cortaderas sirven de base en la RP 1; Merlo conviene si combinás el corredor con visitas urbanas."
    ],
    [
      "Take RP 1 south and locate the turn-off for each stop. In summer, ask at Terminal Nueva about buses to Los Molles, Villa Elena, Piscu Yaco and San Ignacio.",
      "Los Molles or Cortaderas make useful bases on RP 1. Choose Merlo if you are also visiting the town."
    ],
    [
      "沿 1 号省道南下，按各景点地图找到支路。夏季可在新客运站询问往洛斯莫列斯、比利亚埃莱娜、Piscu Yaco 和圣伊格纳西奥的旅游巴士。",
      "洛斯莫列斯、科尔塔德拉斯适合作为 1 号省道沿线的住宿据点。还要逛城里，可住梅尔洛。"
    ],
    [
      "Scendi lungo la RP 1 e individua la deviazione di ogni tappa. In estate chiedi alla Terminal Nueva dei collegamenti per Los Molles, Villa Elena, Piscu Yaco e San Ignacio.",
      "Los Molles o Cortaderas sono basi sulla RP 1. Scegli Merlo se vuoi visitare anche la città."
    ]
  ],
  "circuito-serrano": [
    [
      "Subí por avenida de los Césares y la RP 5. El Merlino con cartel Rincón llega a Museo Kurteff y Mogote Bayo; para el Filo y el Mirador del Sol planificá aparte el tramo alto.",
      "Rincón del Este reduce el traslado hacia la sierra; quedate en el centro si preferís partir desde la Terminal Vieja."
    ],
    [
      "Head uphill on Avenida de los Césares and RP 5. The El Merlino bus marked Rincón serves Museo Kurteff and Mogote Bayo; plan the upper road to Filo Serrano and Mirador del Sol separately.",
      "Stay in Rincón del Este to shorten the drive uphill or in central Merlo to start from Terminal Vieja."
    ],
    [
      "沿克萨雷斯大道和 5 号省道上山。标有 Rincón 的 El Merlino 巴士停靠库尔特夫博物馆和莫戈特巴约；去山脊和太阳观景台需另安排上段交通。",
      "住林孔德尔埃斯特可以缩短上山车程，想从旧客运站出发则住梅尔洛中心。"
    ],
    [
      "Sali da Avenida de los Césares e RP 5. El Merlino con cartello Rincón serve Museo Kurteff e Mogote Bayo; organizza a parte il tratto alto verso Filo Serrano e Mirador del Sol.",
      "Soggiorna a Rincón del Este per accorciare la salita oppure in centro per partire dalla Terminal Vieja."
    ]
  ],
  "pasos-malos": [
    [
      "Desde Merlo seguí el camino asfaltado al arroyo. Para subir a la Cascada Olvidada, acordá con el guía el punto de encuentro antes de salir.",
      "Alojate en Merlo y reservá una mañana para el arroyo o una franja más amplia si hacés la caminata."
    ],
    [
      "From Merlo, follow the paved road to the stream. For Cascada Olvidada, agree on a meeting point with your guide before leaving.",
      "Stay in Merlo and keep a morning for the stream or a longer slot if you are hiking."
    ],
    [
      "从梅尔洛走柏油路去溪边，去隐秘瀑布前先与向导约好会合地点。",
      "住梅尔洛可留一个上午游览溪边。要徒步去瀑布，另留更多时间。"
    ],
    [
      "Da Merlo segui l’asfalto fino al torrente. Per la Cascada Olvidada fissa con la guida il punto di ritrovo prima di partire.",
      "Soggiorna a Merlo e riserva una mattina al torrente, o più tempo se fai l’escursione."
    ]
  ],
  "cerro-de-oro": [
    [
      "Llegá a Cerro de Oro y usá el punto de cada recinto. Si combinás capilla y monasterio, planificá el enlace por Camino del Cerro.",
      "Cerro de Oro acorta el traslado hacia el monasterio; el centro de Merlo permite sumar museos y restaurantes."
    ],
    [
      "Reach Cerro de Oro and use the map pin for each venue. If combining chapel and monastery, plan the connection via Camino del Cerro.",
      "Cerro de Oro shortens the monastery trip; central Merlo makes it easier to add museums and restaurants."
    ],
    [
      "到塞罗德奥罗后按各场所的地图定位。连访小堂和修道院时，经 Camino del Cerro 安排接驳。",
      "住塞罗德奥罗离修道院较近。还想逛博物馆和餐馆，可住梅尔洛中心。"
    ],
    [
      "Raggiungi Cerro de Oro e usa il punto mappa di ogni luogo. Per abbinare cappella e monastero pianifica il collegamento lungo Camino del Cerro.",
      "Cerro de Oro accorcia il tragitto verso il monastero. Il centro di Merlo facilita musei e ristoranti."
    ]
  ],
  "arte-y-diseno": [
    [
      "Agrupá las visitas por calle y llamá antes de unir dos talleres. El mapa de cada ficha conduce a su dirección.",
      "Usá Merlo como base y agrupá los talleres en la misma zona antes de pasar a Rincón del Este o a la RP 1."
    ],
    [
      "Group visits by street and call ahead before pairing studios. Each guide has a map for that venue’s address.",
      "Base yourself in Merlo and group nearby studios before continuing to Rincón del Este or RP 1."
    ],
    [
      "按街区安排画廊和工作室，连访两家之前先确认各自的开放时段。每篇地图都对应场所地址。",
      "可住梅尔洛，先访问同一街区的工作室，再前往林孔德尔埃斯特或 1 号省道沿线。"
    ],
    [
      "Raggruppa le visite per strada e chiama prima di unire due laboratori. Ogni scheda ha la mappa del proprio indirizzo.",
      "Usa Merlo come base e raggruppa gli studi vicini prima di spostarti verso Rincón del Este o la RP 1."
    ]
  ],
  "otras-excursiones": [
    [
      "Planificá Bajo de Véliz por Santa Rosa del Conlara y el reloj solar por avenida Dos Venados. Hacé cada traslado con su propio destino de mapa.",
      "Quedate en Merlo para el reloj solar; para Bajo de Véliz, Santa Rosa del Conlara es una base más cercana al parque."
    ],
    [
      "Plan Bajo de Véliz via Santa Rosa del Conlara and the sundial via Avenida Dos Venados. Use the separate map destination for each.",
      "Stay in Merlo for the sundial; Santa Rosa del Conlara is a closer base for Bajo de Véliz."
    ],
    [
      "去下贝利斯省立公园经圣罗莎德尔孔拉拉；去日晷走多斯贝纳多斯大道。两处分别使用自己的地图定位。",
      "看日晷可住梅尔洛。去下贝利斯省立公园，可住离公园更近的圣罗莎德尔孔拉拉。"
    ],
    [
      "Organizza Bajo de Véliz passando da Santa Rosa del Conlara e la meridiana da Avenida Dos Venados. Usa la destinazione specifica per ogni tappa.",
      "Soggiorna a Merlo per la meridiana; Santa Rosa del Conlara è più vicina a Bajo de Véliz."
    ]
  ]
} as const;
export const practicalLabels = {
  "es": [
    "Explorá el lugar",
    "Tipo de visita",
    "Circuito",
    "Horarios de apertura",
    "Entradas y gastos",
    "Cómo llegar",
    "Descubrí el lugar",
    "Antes de salir",
    "Dónde alojarse",
    "Dirección y mapa",
    "Abrir ruta",
    "¿Qué otra parada puedo sumar?",
    "Directorio de alojamientos",
    "Privacidad",
    "Condiciones",
    "Cookies",
    "Inicio",
    "Indicaciones para un circuito distinto"
  ],
  "en": [
    "Explore the attraction",
    "Type of visit",
    "Itinerary",
    "Opening hours",
    "Admission and costs",
    "Getting there",
    "Discover the attraction",
    "Before you go",
    "Where to stay",
    "Address and map",
    "Open directions",
    "What other stop can I add?",
    "Accommodation directory",
    "Privacy",
    "Terms",
    "Cookies",
    "Home",
    "Directions for a separate outing"
  ],
  "zh": [
    "探索景点",
    "景点类型",
    "所属线路",
    "开放时间",
    "门票与费用",
    "交通方式",
    "历史、特色与体验",
    "游览须知",
    "住宿建议",
    "地址与地图",
    "打开导航",
    "还能顺路去哪一站？",
    "住宿名录",
    "隐私政策",
    "使用条款",
    "Cookie 设置",
    "首页",
    "另行安排的出行路线"
  ],
  "it": [
    "Esplora il luogo",
    "Tipo di visita",
    "Itinerario",
    "Orari di apertura",
    "Ingresso e costi",
    "Come arrivare",
    "Storia, caratteristiche ed esperienza",
    "Prima di partire",
    "Dove alloggiare",
    "Indirizzo e mappa",
    "Apri indicazioni",
    "Quale altra tappa posso aggiungere?",
    "Elenco degli alloggi",
    "Privacy",
    "Condizioni",
    "Cookie",
    "Home",
    "Indicazioni per un’altra escursione"
  ]
} as const;

export const venueDetails: Partial<Record<PlaceId, { hours?: Localized; costs?: Localized; source: string }>> = {
  "casa-del-poeta-aguero": {
    "hours": {
      "es": "Lunes a viernes 8:00–14:00 y 15:00–21:00; sábados, domingos y feriados 8:00–13:00 y 16:00–21:00.",
      "en": "Monday to Friday 8:00–14:00 and 15:00–21:00. Weekends and public holidays 8:00–13:00 and 16:00–21:00.",
      "zh": "周一至周五 8:00–14:00、15:00–21:00；周末与法定假日 8:00–13:00、16:00–21:00。",
      "it": "Da lunedì a venerdì 8:00–14:00 e 15:00–21:00. Sabato, domenica e festivi 8:00–13:00 e 16:00–21:00."
    },
    "costs": {
      "es": "Entrada libre a la casa museo.",
      "en": "Free admission to the house museum.",
      "zh": "故居博物馆免门票。",
      "it": "Ingresso gratuito alla casa museo."
    },
    "source": "https://villademerlo.gob.ar/comenzaron-los-talleres-culturales-en-la-casa-del-poeta/"
  },
  "la-celina": {
    "hours": {
      "es": "Lunes a sábado, 11:00–19:00.",
      "en": "Monday to Saturday, 11:00–19:00.",
      "zh": "周一至周六 11:00–19:00。",
      "it": "Da lunedì a sabato, 11:00–19:00."
    },
    "source": "https://villademerlo.tur.ar/circuito-arte-y-diseno/"
  },
  "algarrobo-abuelo": {
    "hours": {
      "es": "El pasaporte turístico indica apertura diaria de 9:30 a 18:30.",
      "en": "The tourism passport lists daily opening from 9:30 to 18:30.",
      "zh": "旅游手册列出的开放时间为每天 9:30–18:30。",
      "it": "Il passaporto turistico indica apertura tutti i giorni dalle 9:30 alle 18:30."
    },
    "source": "https://villademerlotur.com/wp-content/uploads/2025/01/PASAPORTE-2025.pdf#page=6"
  },
  "balneario-el-talar": {
    "costs": {
      "es": "Consultá en el complejo los importes vigentes para pasar el día, acampar y contratar una excursión con guía.",
      "en": "Ask at the complex for current rates for day use, camping and guided hikes.",
      "zh": "日间入场、露营和向导徒步的费用，请分别向浴场咨询。",
      "it": "Chiedi al complesso le tariffe per la giornata, il campeggio e le escursioni guidate."
    },
    "source": "https://losmolles.gob.ar/camping-el-talar/"
  },
  "capilla-san-pedro-papagayos": {
    "hours": {
      "es": "Misa los sábados a las 18:00; consultá a la administración pastoral para una visita interior.",
      "en": "Mass on Saturday at 18:00. Ask the pastoral administration about visiting the interior.",
      "zh": "周六 18:00 举行弥撒；参观内部可向牧灵管理处咨询。",
      "it": "Messa il sabato alle 18:00. Per visitare l’interno rivolgiti all’amministrazione pastorale."
    },
    "source": "https://capillasdelacosta.com.ar/papagayos/"
  },
  "parque-yucat": {
    "hours": {
      "es": "De marzo a diciembre, jueves a sábado de 10:00 a 17:30. En enero y febrero, todos los días de 10:00 a 13:00 y de 17:00 a 20:30. Cierra cuando llueve.",
      "en": "March to December, Thursday to Saturday from 10:00 to 17:30. January and February, daily from 10:00 to 13:00 and 17:00 to 20:30. Closed in rain.",
      "zh": "3–12 月周四至周六 10:00–17:30，1–2 月每天 10:00–13:00、17:00–20:30。下雨时闭园。",
      "it": "Da marzo a dicembre, da giovedì a sabato, 10:00–17:30. A gennaio e febbraio tutti i giorni, 10:00–13:00 e 17:00–20:30. Chiuso in caso di pioggia."
    },
    "source": "https://www.yucatparquetematico.com.ar/"
  },
  "los-siete-saltos": {
    "hours": {
      "es": "Acordá hora de salida y regreso con un guía habilitado.",
      "en": "Agree a departure and return time with a licensed guide.",
      "zh": "与持证向导约定出发和返回时间。",
      "it": "Concorda l’orario di partenza e rientro con una guida abilitata."
    },
    "costs": {
      "es": "Pedí al guía el precio y consultá qué incluye la excursión.",
      "en": "Ask the guide for the price and what is included.",
      "zh": "向向导询问费用及所含服务。",
      "it": "Chiedi alla guida il prezzo e i servizi inclusi."
    },
    "source": "https://losmolles.gob.ar/que-hacer-en-los-molles/"
  },
  'mirador-del-tala-caido': {
    costs: { es: 'Acceso gratuito.', en: 'Free admission.', zh: '免费开放。', it: 'Ingresso gratuito.' },
    source: 'https://villademerlo.tur.ar/como-moverse-en-la-ciudad/vehiculo-propio/',
  },
  'salto-del-tabaquillo': {
    costs: {
      es: 'Consultá al guía por el precio de la excursión y qué incluye.',
      en: 'Ask your guide for the excursion price and what it includes.',
      zh: '请向向导询问徒步费用及所含服务。',
      it: 'Chiedi alla guida il prezzo dell’escursione e che cosa comprende.',
    },
    source: 'https://villademerlo.tur.ar/circuitos/',
  },
  "bajo-de-veliz": {
    "hours": {
      "es": "Todos los días, 9:00–15:00.",
      "en": "Daily, 9:00–15:00.",
      "zh": "每日 9:00–15:00。",
      "it": "Tutti i giorni, 9:00–15:00."
    },
    "source": "https://ambiente.sanluis.gov.ar/areas-naturales-protegidas/bajo-de-veliz/"
  },
  "museo-lolma": {
    "hours": {
      "es": "Lunes a viernes 8:00–20:00.",
      "en": "Monday to Friday 8:00–20:00.",
      "zh": "周一至周五 8:00–20:00。",
      "it": "Da lunedì a venerdì 8:00–20:00."
    },
    "source": "https://villademerlo.gob.ar/mi-ciudad/turismo-y-cultura/index.php"
  },
  "casa-museo-palmira-scrosoppi": {
    "hours": {
      "es": "Lunes a viernes 8:00–20:00.",
      "en": "Monday to Friday 8:00–20:00.",
      "zh": "周一至周五 8:00–20:00。",
      "it": "Da lunedì a venerdì 8:00–20:00."
    },
    "source": "https://villademerlo.gob.ar/mi-ciudad/turismo-y-cultura/index.php"
  },
  "casa-del-bicentenario": {
    "hours": {
      "es": "Lunes a viernes 8:00–20:00.",
      "en": "Monday to Friday 8:00–20:00.",
      "zh": "周一至周五 8:00–20:00。",
      "it": "Da lunedì a venerdì 8:00–20:00."
    },
    "source": "https://villademerlo.gob.ar/mi-ciudad/turismo-y-cultura/index.php"
  },
  "melina-romero-gres": {
    "hours": {
      "es": "Lunes a sábado 10:00–16:00.",
      "en": "Monday to Saturday 10:00–16:00.",
      "zh": "周一至周六 10:00–16:00。",
      "it": "Da lunedì a sabato 10:00–16:00."
    },
    "source": "https://villademerlo.tur.ar/circuito-arte-y-diseno/"
  },
  "mutuo-atelier": {
    "hours": {
      "es": "Lunes a sábado 10:00–12:30 / 16:30–19:30.",
      "en": "Monday to Saturday 10:00–12:30 / 16:30–19:30.",
      "zh": "周一至周六 10:00–12:30 / 16:30–19:30。",
      "it": "Da lunedì a sabato 10:00–12:30 / 16:30–19:30."
    },
    "source": "https://villademerlo.tur.ar/circuito-arte-y-diseno/"
  },
  "umbral-arte-ceramica": {
    "hours": {
      "es": "Martes a sábado 10:40–13:00 / 17:30–20:00.",
      "en": "Tuesday to Saturday 10:40–13:00 / 17:30–20:00.",
      "zh": "周二至周六 10:40–13:00 / 17:30–20:00。",
      "it": "Da martedì a sabato 10:40–13:00 / 17:30–20:00."
    },
    "source": "https://villademerlo.tur.ar/circuito-arte-y-diseno/"
  },
  "mechon-atelier": {
    "hours": {
      "es": "Lunes a viernes 9:30–19:00; sábados 9:30–20:00.",
      "en": "Monday to Friday 9:30–19:00; Saturday 9:30–20:00.",
      "zh": "周一至周五 9:30–19:00，周六 9:30–20:00。",
      "it": "Da lunedì a venerdì 9:30–19:00; sabato 9:30–20:00."
    },
    "source": "https://villademerlo.tur.ar/circuito-arte-y-diseno/"
  },
  'mogote-bayo': {
    hours: {
      es: 'Horario general 9:30–17:00. Última salida del recorrido largo a las 15:00 y del corto a las 16:00. Consultá los días de apertura en el calendario provincial.',
      en: 'General hours 9:30–17:00. Last departure is 15:00 for the long trail and 16:00 for the short trail. See the provincial calendar for opening days.',
      zh: '一般开放时段为 9:30–17:00。长线最晚 15:00 出发，短线最晚 16:00 出发。开放日参见省政府公告。',
      it: 'Orario generale 9:30–17:00. Ultima partenza alle 15:00 per il sentiero lungo e alle 16:00 per quello breve. Consulta il calendario provinciale per i giorni di apertura.',
    },
    costs: { es: 'Entrada libre.', en: 'Free admission.', zh: '免费入场。', it: 'Ingresso gratuito.' },
    source: 'https://ambiente.sanluis.gov.ar/areas-naturales-protegidas/mogote-bayo/',
  },
  'viejo-molino': {
    costs: { es: 'Entrada libre.', en: 'Free admission.', zh: '免费入场。', it: 'Ingresso gratuito.' },
    source: 'https://villademerlo.tur.ar/como-moverse-en-la-ciudad/colectivo-urbano/',
  },
  'plaza-sobremonte': {
    costs: { es: 'Acceso libre a la plaza pública.', en: 'Free access to the public square.', zh: '公共广场免费进入。', it: 'Accesso libero alla piazza pubblica.' },
    source: 'https://hcdvillademerlo.com/index.php/2022/12/12/ordenanza-n-ix-1081-c-d-2022/',
  },
  'mirador-del-sol': {
    costs: { es: 'Acceso gratuito al mirador; las actividades se contratan aparte.', en: 'The viewpoint is free to access. Book activities separately.', zh: '观景台免费进入，体验项目另行预约。', it: 'Accesso gratuito al belvedere. Le attività si prenotano a parte.' },
    source: 'https://villademerlotur.com/como-moverse-en-la-ciudad/vehiculo-propio/',
  },
  'filo-serrano': {
    costs: { es: 'El acceso vehicular tiene cargo. Consultá la tarifa del día en el acceso.', en: 'There is a vehicle entry charge. Check the day’s rate at the entrance.', zh: '车辆入场收费，当日价格见入口。', it: 'L’accesso veicolare è a pagamento. Controlla la tariffa del giorno all’ingresso.' },
    source: 'https://villademerlotur.com/como-moverse-en-la-ciudad/vehiculo-propio/',
  },
  'museo-kurteff': {
    hours: { es: 'Coordiná el horario del recorrido directamente con el museo.', en: 'Arrange a visit time directly with the museum.', zh: '参观时段直接与博物馆约定。', it: 'Concorda l’orario direttamente con il museo.' },
    source: 'https://www.museokurteff.org.ar/',
  },
  'arena-arte': {
    hours: { es: 'Llamá al 11 3107 7859 para coordinar la visita.', en: 'Call 11 3107 7859 to arrange a visit.', zh: '致电 11 3107 7859 预约参观。', it: 'Chiama l’11 3107 7859 per concordare la visita.' },
    source: 'https://villademerlo.tur.ar/circuito-arte-y-diseno/',
  },
  'casa-emaus': {
    hours: { es: 'Visita con cita previa en Pasaje Las Tacuaras.', en: 'Visit by appointment at Pasaje Las Tacuaras.', zh: '拉斯塔夸拉斯巷展厅需预约参观。', it: 'Visita su appuntamento in Pasaje Las Tacuaras.' },
    source: 'https://villademerlo.tur.ar/circuito-arte-y-diseno/',
  },
};

export const localHighlights = {
  "mirador-penon-colorado": [
    "En el suelo arcilloso crecen chilcas. Desde la cima, seguí con la vista el cauce del arroyo El Tigre entre las laderas.",
    "Chilca shrubs grow on the clay soil. From the top, follow El Tigre stream with your eyes as it cuts between the slopes.",
    "黏土上长着奇尔卡灌木。到山顶后，可以顺着埃尔蒂格雷溪观察它如何从山坡之间流过。",
    "Sull’argilla crescono arbusti di chilca. Dalla cima segui con lo sguardo il torrente El Tigre fra i pendii."
  ],
  "mirador-cabeza-del-indio": [
    "El nombre alude al perfil de una formación de la sierra. Mirá el conjunto de troncos, piedra y techos de caña y paja alrededor del patio.",
    "The name refers to the profile of a rock formation in the hills. Look for the logs, stone and reed-and-thatch roofs around the courtyard.",
    "名称来自山中一处岩体的轮廓。庭院周围可以看到原木、石墙以及芦苇和茅草屋顶。",
    "Il nome richiama il profilo di una formazione rocciosa. Intorno al cortile osserva tronchi, pietra e tetti di canne e paglia."
  ],
  "cascada-del-aguilucho": [
    "El cauce y las piedras forman parte del recorrido; cerca del salto se ve cómo el agua se abre paso entre las paredes rocosas.",
    "The streambed and rocks are part of the route. Near the falls you can see how the water passes between the rock walls.",
    "溪床和岩石是徒步的一部分。到瀑布附近时，可以看见水流从岩壁之间穿过。",
    "Il letto del torrente e le rocce fanno parte del percorso. Vicino alla cascata si vede l’acqua farsi strada fra le pareti rocciose."
  ],
  "arroyo-papagayos": [
    "En las partes angostas, las paredes de roca enmarcan los pozones. Observá el cambio entre el cauce principal y el afluente en Corralito.",
    "Rock walls frame pools where the gorge narrows. Look for the change from the main stream to the tributary on the Corralito route.",
    "溪谷收窄处，两边的岩壁围出水潭。走科拉利托路线时，可以留意主溪与支流的地貌变化。",
    "Nei tratti stretti, le pareti rocciose incorniciano le pozze. Osserva il passaggio dal torrente principale all’affluente lungo il circuito Corralito."
  ],
  "parque-yucat": [
    "Compará las viviendas recreadas y las escenas de molienda. La muestra presenta una interpretación de la vida comechingona del siglo XVI mediante ambientaciones contemporáneas.",
    "Compare the recreated houses and grinding scenes. The displays interpret 16th-century Comechingón life through modern reconstructions.",
    "对照不同住宅和谷物研磨场景。这些现代复原展示了 16 世纪科梅钦贡人的生活。",
    "Confronta le abitazioni e le scene di macinazione. Le installazioni contemporanee interpretano la vita comechingón del Cinquecento."
  ],
  "los-siete-saltos": [
    "A medida que subís, cambia la vista del cauce. Los escalones de roca separan las caídas, que se destacan especialmente tras las lluvias.",
    "The view of the stream changes as you climb. Rock steps separate the falls, which stand out especially after rain.",
    "上山时可以从不同高度观察溪水。岩阶将落差分成数段，雨后瀑布在山坡上格外显眼。",
    "Durante la salita cambia la prospettiva sul torrente. I gradoni di roccia separano le cascate, particolarmente visibili dopo la pioggia."
  ],
  "balneario-papagayos": [
    "Las mesas y asadores permiten hacer una pausa en la ruta. Para pasar la noche, consultá las condiciones del camping por separado.",
    "The tables and grills make this a place to break up the drive. Ask separately about campsite conditions if you plan to stay overnight.",
    "带桌椅和烤台的区域适合在自驾途中歇脚。打算过夜时，请另向营地询问入住条件。",
    "Tavoli e griglie sono comodi per una pausa durante il viaggio. Per pernottare chiedi a parte le condizioni del campeggio."
  ],
  "capilla-san-pedro-papagayos": [
    "Los vecinos eligieron a San Pedro como patrono en 1954. La fachada y el campanario permiten reconocer la capilla desde la plaza.",
    "Residents chose St Peter as their patron in 1954. The façade and bell tower make the chapel easy to spot from the square.",
    "当地居民于 1954 年选定圣伯多禄为主保。站在广场上，可凭石砌立面和钟楼认出小堂。",
    "Gli abitanti scelsero san Pietro come patrono nel 1954. La facciata e il campanile rendono la cappella riconoscibile dalla piazza."
  ],
  "mirador-del-tala-caido": [
    "El tala inclinado que da nombre al mirador es un árbol nativo. Mirá cómo el paisaje cambia del monte del primer plano a las parcelas del valle.",
    "The leaning tala tree that gives the viewpoint its name is a native species. Watch the landscape shift from the scrub in the foreground to the fields on the valley floor.",
    "观景台得名于一棵倾斜的本地塔拉树。留意视野如何从近处的灌木过渡到谷底的田块。",
    "Il tala inclinato da cui prende il nome il belvedere è un albero autoctono. Osserva il passaggio dalla vegetazione in primo piano ai campi sul fondovalle."
  ],
  "salto-del-tabaquillo": [
    "El salto lleva el nombre del tabaquillo, árbol nativo de las sierras altas. Mirá cómo cambia la vegetación entre el cauce y las laderas.",
    "The waterfall takes its name from the tabaquillo, a tree native to the high hills. Watch how the vegetation changes between the streambed and the slopes.",
    "瀑布以高山原生树种塔巴基略命名。沿途留意溪床与坡地植被的变化。",
    "La cascata prende il nome dal tabaquillo, un albero autoctono delle zone più alte. Osserva come cambia la vegetazione tra il letto del torrente e i pendii."
  ],
  "biblioteca-leopoldo-lugones": [
    "La construcción de adobe data de 1840. Las cañas del techo y las vigas de algarrobo muestran los materiales empleados en las antiguas construcciones de la zona.",
    "The adobe building dates to 1840. The reed roof and carob beams show the materials used in old buildings in the area.",
    "土坯小屋建于 1840 年。屋顶的芦苇和角豆木梁保留了当地旧式建筑的用材特色。",
    "L’edificio in adobe risale al 1840. Il tetto in canne e le travi di carrubo mostrano i materiali delle vecchie costruzioni della zona."
  ],
  "parque-recreativo": [
    "El predio combina espacios de paseo con instalaciones deportivas. La pileta y las canchas tienen condiciones de uso propias.",
    "The grounds combine walking areas and sports facilities. The pool and courts have their own conditions of use.",
    "园内有步行区和运动设施。游泳池和球场各有使用规则。",
    "Il parco abbina zone per passeggiare e impianti sportivi. La piscina e i campi hanno regole di utilizzo proprie."
  ],
  "santuario-medalla-milagrosa": [
    "Las placas junto a la entrada recuerdan la proclamación del templo como santuario en 1984 y su décimo aniversario.",
    "Plaques at the entrance mark the church’s designation as a shrine in 1984 and its tenth anniversary.",
    "入口旁的纪念牌记录了教堂在 1984 年获定为朝圣堂，以及此事十周年的纪念。",
    "Le targhe all’ingresso ricordano la proclamazione della chiesa a santuario nel 1984 e il suo decimo anniversario."
  ],
  "viejo-molino": [
    "Los cimientos del molino explican el nombre de la reserva. Compará ese rastro de trabajo junto al agua con el cauce y el monte que se cuidan hoy.",
    "The mill foundations explain the reserve’s name. Compare that trace of work beside the water with the stream and woodland conserved today.",
    "旧磨坊的地基解释了保护区的名字。可以把溪边留下的生产遗迹，与今天受到保护的溪流和林地一起看。",
    "Le fondamenta del mulino spiegano il nome della riserva. Confronta la traccia del lavoro lungo l’acqua con il torrente e il bosco oggi tutelati."
  ],
  "museo-lolma": [
    "Lolma alude al algarrobal en el habla camiare. Los objetos domésticos cuentan la vida de Merlo desde una escala distinta de la historia geológica de sus fósiles.",
    "Lolma refers to a carob grove in Camiare speech. The household objects tell Merlo’s story on a different timescale from the fossils.",
    "Lolma 在卡米亚雷语中指角豆树林。生活器物讲述梅尔洛近代日常，化石则把时间拉回更久远的过去。",
    "Lolma indica un bosco di carrubi nella parlata camiare. Gli oggetti domestici raccontano Merlo su una scala temporale diversa da quella dei fossili."
  ],
  "mogote-bayo": [
    "El Chaco Serrano es el ecosistema que protege la reserva. En las transiciones de sombra a terreno abierto, observá cómo cambia la cobertura vegetal.",
    "The reserve protects Chaco Serrano habitat. As the trail leaves the shade, notice how the vegetation cover changes.",
    "保护区守护的是山地查科生态。步道从树荫进入开阔地时，可比较两处植被的覆盖程度。",
    "La riserva tutela il Chaco Serrano. Nei passaggi dall’ombra al terreno aperto, osserva come cambia la copertura vegetale."
  ],
  "bajo-de-veliz": [
    "La lectura del lugar empieza por los estratos, no por una pieza aislada. Las rocas del Carbonífero conservan rastros de plantas y animales muy anteriores al paisaje actual.",
    "Read the site through its layers. Carboniferous rocks preserve traces of plants and animals from long before the present landscape.",
    "先从岩层理解这处地点。石炭纪岩石保存了远早于现今地貌的动植物痕迹。",
    "Leggi il luogo attraverso gli strati. Le rocce del Carbonifero conservano tracce di piante e animali molto precedenti al paesaggio attuale."
  ],
  "capilla-del-rosario": [
    "Mirá el lateral además de la fachada: la galería desemboca en el campanario y muestra cómo se organiza una capilla de nave pequeña.",
    "Look beyond the façade: the side gallery leads to the bell tower and shows how the small chapel is laid out.",
    "看完正面再看侧廊，侧廊通向钟楼，能读出小型中殿、廊道和钟楼的关系。",
    "Guarda oltre la facciata: il portico laterale porta al campanile e mostra l’organizzazione della piccola cappella."
  ],
  "casa-del-poeta-aguero": [
    "El paso de sala a corredor y patio conserva la escala de vivienda. Los manuscritos añaden la dimensión literaria sin perder ese contexto doméstico.",
    "The rooms, passage and courtyard retain the scale of a home. The manuscripts add a literary dimension to that domestic setting.",
    "从展厅走到廊道与庭院，仍能感到原住宅的尺度。手稿陈列让诗人的文学创作和居家环境相互呼应。",
    "Stanze, portico e cortile conservano la scala di una casa. I manoscritti aggiungono la dimensione letteraria a questo contesto domestico."
  ],
  "casa-museo-palmira-scrosoppi": [
    "La casa pasó de ser un lugar de encuentro entre artistas a alojar muestras y talleres públicos. Prestá atención a cómo cada sala pequeña organiza el recorrido de la exposición.",
    "The house went from a meeting place for artists to a venue for public exhibitions and workshops. Notice how each small room shapes the exhibition route.",
    "旧宅从艺术家聚会场所变成公共展览和工作坊空间。可留意各间展厅怎样利用原住宅的尺度安排观展顺序。",
    "La casa è passata da ritrovo di artisti a sede di mostre e laboratori pubblici. Osserva come ogni stanza organizza il percorso espositivo."
  ],
  "balneario-el-talar": [
    "La clave del lugar es la transición entre instalaciones y ribera: cerca de las piletas se concentra la actividad, mientras el arroyo explica el emplazamiento del complejo.",
    "The shift from pools to riverbank defines the site. Activity clusters around the pools, while the stream explains the complex’s location.",
    "这里的特点是从泳池设施过渡到自然溪岸。活动集中在泳池区，而溪流解释了浴场为何建在这里。",
    "Il passaggio dalle piscine alla riva caratterizza il luogo. L’attività si concentra presso le piscine, mentre il torrente spiega la posizione del complesso."
  ],
  "dique-piscu-yaco": [
    "Desde la playa se aprecia el contraste entre el cuerpo de agua y los faldeos de las Comechingones. El embalse recibe agua de La Sepultura.",
    "From the beach, look at the contrast between the open water and the Comechingones slopes. La Sepultura stream feeds the reservoir.",
    "从沙滩看开阔水面与科梅钦戈内斯山坡的对比。水库由拉塞普尔图拉溪供水。",
    "Dalla spiaggia osserva il contrasto tra l’acqua e i pendii delle Comechingones. Il bacino è alimentato dal torrente La Sepultura."
  ],
  "plaza-sobremonte": [
    "El aljibe, las farolas y el busto de San Martín permiten leer el patrimonio de la plaza a pie, además de la relación visual con la capilla.",
    "Walk past the cistern, lamps and San Martín bust to read the square’s heritage and its visual relationship with the chapel.",
    "沿广场看旧水井、路灯和圣马丁半身像，再回望小堂，能把广场的历史构件和周围建筑联系起来。",
    "Passa da cisterna, lampioni e busto di San Martín per leggere il patrimonio della piazza e il suo rapporto con la cappella."
  ],
  "museo-kurteff": [
    "Las piezas muestran el metal como material expresivo: el brillo, las marcas y las uniones cambian al moverte de frente a un lateral.",
    "The pieces use metal as an expressive material. Shine, marks and joints change as you move from the front to one side.",
    "这里的金属本身就是表现手段。从正面走到侧面，亮面、加工痕迹和接缝会以不同角度显现。",
    "Le opere usano il metallo come materiale espressivo. Riflessi, segni e giunzioni cambiano passando dal fronte al lato."
  ],
  "casa-del-bicentenario": [
    "Acá importa lo que ocurre en el edificio: danza, muestras y talleres mantienen activa la sede comunitaria de Piedra Blanca.",
    "The activity inside matters here: dance, exhibitions and workshops keep this Piedra Blanca community venue active.",
    "这里的看点在于场馆的日常使用。舞蹈、展览和工作坊让它成为彼德拉布兰卡仍在使用的社区文化空间。",
    "Qui conta ciò che avviene nell’edificio: danza, mostre e laboratori mantengono attiva la sede comunitaria di Piedra Blanca."
  ],
  "algarrobo-abuelo": [
    "La copa baja invita a mirar el árbol en horizontal. En el circuito literario, este paisaje complementa las salas de la Casa del Poeta.",
    "The low canopy rewards a horizontal view. On the literary circuit, this landscape complements the rooms at the poet’s house.",
    "低垂的树冠适合横向观察。在文学线路里，这处户外景观与诗人故居的室内陈列互为补充。",
    "La chioma bassa invita a guardare l’albero in orizzontale. Nell’itinerario letterario il paesaggio completa le sale della Casa del Poeta."
  ],
  "mirador-del-sol": [
    "La terraza permite leer el desnivel por capas: curva de la ruta, manzanas de Merlo y llanura del Conlara.",
    "The terrace shows elevation in layers: the bend in the road, Merlo’s town blocks and the Conlara plain.",
    "平台上可以逐层读出高差：近处是省道弯道，中间是梅尔洛街区，远处是孔拉拉平原。",
    "Dalla terrazza si legge il dislivello per strati: curva della strada, isolati di Merlo e pianura del Conlara."
  ],
  "filo-serrano": [
    "En el filo cambia el eje de observación: girá desde la vertiente de Merlo hacia el lado cordobés para comparar perfiles de valle.",
    "At the ridge, change direction from the Merlo side toward Córdoba to compare the shapes of the valleys.",
    "到了山脊，先看梅尔洛一侧，再转向科尔多瓦一侧，比较不同河谷的轮廓。",
    "Sul crinale cambia direzione dal versante di Merlo verso Córdoba per confrontare i profili delle valli."
  ],
  "balneario-rincon": [
    "La pileta y la arboleda hacen visible cómo el arroyo Juan Pérez se integra al uso recreativo del barrio.",
    "The pool and shade trees show how Juan Pérez stream fits into neighbourhood recreation.",
    "泳池与树荫相邻，能看出胡安·佩雷斯溪如何融入社区的休闲空间。",
    "Piscina e alberi mostrano come il Juan Pérez si integri nella ricreazione del quartiere."
  ],
  "arroyo-pasos-malos": [
    "El paisaje se lee desde el contraste entre roca y agua: las paredes de la quebrada enmarcan el cauce y el camino termina junto al tramo bajo.",
    "The contrast between rock and water defines the site. Ravine walls frame the stream and the road reaches the lower stretch.",
    "岩壁与溪水形成对比。峡谷两侧把溪道围合起来，车道抵达的是下游河段。",
    "Il contrasto tra roccia e acqua definisce il luogo. Le pareti incorniciano il torrente e la strada raggiunge il tratto basso."
  ],
  "cascada-olvidada": [
    "Al llegar, separá visualmente tres elementos: el borde superior, la cortina de agua y la poza rocosa que recibe la caída.",
    "On arrival, pick out three features: the upper lip, the curtain of water and the rocky pool below.",
    "抵达后可分三层观察：岩崖顶缘、垂落的水幕和下方承接水流的岩潭。",
    "All’arrivo distingui tre elementi: il bordo superiore, la cortina d’acqua e la pozza rocciosa sotto la cascata."
  ],
  "cascada-esmeralda": [
    "La poza concentra el color que da nombre al salto. Al mirar desde un punto firme, compará el tono del agua bajo el sol y en sombra.",
    "The pool holds the colour that gives the falls their name. From firm ground compare the water in sun and shade.",
    "瀑布因潭水泛绿而得名。从稳固处比较阳光和阴影里的水色。",
    "La pozza concentra il colore che dà nome alla cascata. Da terreno stabile confronta il tono dell’acqua al sole e in ombra."
  ],
  "chorro-san-ignacio": [
    "El cambio de escala llega al final del paseo: el cauce que acompaña la caminata se convierte en una caída alta entre paredes de roca.",
    "The sense of scale changes at the end: the stream beside the trail becomes a tall drop between rock walls.",
    "到步行段终点时尺度骤然变化，沿路相伴的小溪变成两面岩壁之间的高瀑。",
    "La scala cambia alla fine della passeggiata: il torrente lungo la via diventa una cascata alta tra pareti rocciose."
  ],
  "monasterio-de-belen": [
    "La fachada clara y el perfil sencillo de la capilla destacan contra el monte. La visita se entiende desde la convivencia entre el espacio de culto y la clausura.",
    "The pale façade and simple chapel outline stand out against the hillside. The public worship space sits beside the cloistered community.",
    "浅色立面与简洁的小堂轮廓从山坡背景中凸显。开放的礼拜空间与隐修区相邻，参观时留意两者的边界。",
    "La facciata chiara e il profilo semplice della cappella risaltano contro il monte. Lo spazio di culto aperto convive con la clausura."
  ],
  "capilla-sagrada-familia": [
    "Desde la calle, fijate en la relación entre la entrada y la escala modesta del edificio: es una capilla nacida de una iniciativa vecinal.",
    "From the street, observe the entrance and the modest scale of a chapel started by neighbours.",
    "从街道观察入口和建筑的尺度。这里原本是社区居民发起建设的小堂。",
    "Dalla strada osserva l’ingresso e la scala modesta di una cappella nata dall’iniziativa del quartiere."
  ],
  "reloj-solar-ojo-del-tiempo": [
    "La escultura cumple una función: compará la estructura de colores, la sombra que proyecta y las marcas sobre las que cae.",
    "The sculpture has a job to do. Compare the coloured structure, its shadow and the markings the shadow falls on.",
    "这座雕塑同时有计时功能。可以对照彩色构件、投下的影子及影子落在的刻度。",
    "La scultura ha una funzione. Confronta la struttura colorata, la sua ombra e le tacche su cui cade."
  ],
  "arena-arte": [
    "En la visita, el contraste entre superficie rígida y tejido pintado permite observar cómo un mismo gesto cambia con el soporte.",
    "Rigid surfaces and hand-painted textiles show how the same kind of mark changes with the medium.",
    "把硬质作品和手绘织物放在一起看，可以观察同类笔触换了媒介之后的变化。",
    "Supporti rigidi e tessuti dipinti mostrano come un segno cambia a seconda del materiale."
  ],
  "casa-emaus": [
    "Una pintura pide distancia frontal; una escultura cambia al rodearla. Alterná ambos modos de mirar en la sala.",
    "A painting rewards a front-on view; a sculpture changes as you move around it. Alternate those viewpoints in the gallery.",
    "面对绘画可留出正面观看距离，雕塑则适合换角度看轮廓。逛展厅时可以交替用这两种观察方式。",
    "Un dipinto invita a una vista frontale; una scultura cambia girandole intorno. Alterna i due sguardi nella sala."
  ],
  "la-celina": [
    "Compará el perfil exterior con el acabado de la boca o el borde: se perciben mejor las decisiones de forma y superficie.",
    "Compare the outside profile with the rim finish to see choices about form and surface more clearly.",
    "把器物外轮廓与口沿的表面处理对照看，更容易辨认造型和肌理的设计。",
    "Confronta il profilo esterno con la finitura del bordo per leggere meglio forma e superficie."
  ],
  "las-casitas-diseno": [
    "Elegí un conjunto y separá visualmente material, función y escala. Esa comparación ayuda a entender por qué se agruparon las piezas.",
    "Choose one display and compare material, function and scale. It helps show why the objects were grouped together.",
    "选一组陈列，分别看材料、用途和尺度，就能理解这些物件为何摆在一起。",
    "Scegli un gruppo esposto e confronta materiale, funzione e scala. Aiuta a capire perché i pezzi sono accostati."
  ],
  "mechon-atelier": [
    "La textura alta del tufting contrasta con las líneas de copa y ala de un sombrero. Buscá ese contraste al mirar ambos trabajos.",
    "Raised tufting contrasts with the lines of a hat’s crown and brim. Look for that distinction when viewing both crafts.",
    "簇绒的立体肌理和帽冠、帽檐的线条形成对比。看两种工艺时可以留意这个差别。",
    "Il rilievo del tufting contrasta con le linee della calotta e della tesa. Cerca questa differenza osservando entrambe le tecniche."
  ],
  "melina-romero-gres": [
    "El espesor, el peso visual y el remate del esmalte ayudan a reconocer cómo se resolvió cada pieza de gres.",
    "Thickness, apparent weight and glaze edges show how each stoneware piece was finished.",
    "器壁厚薄、视觉重量和釉面收边，可以帮助辨认每件炻器怎样完成。",
    "Spessore, peso visivo e bordo dello smalto mostrano come è finito ogni pezzo in gres."
  ],
  "mutuo-atelier": [
    "En una pieza utilitaria, buscá dos puntos: el apoyo sobre la mesa y la parte que toma la mano.",
    "In a functional piece, look at two points: the base touching the table and the part held in the hand.",
    "观察实用陶器时找两个点：落在桌面的底部，以及手握的位置。",
    "In un pezzo d’uso cerca due punti: l’appoggio sul tavolo e la parte che si impugna."
  ],
  "umbral-arte-ceramica": [
    "Al mirar piezas utilitarias junto a obras de exhibición, elegí una terminación mate o en relieve y observá cómo responde a la luz.",
    "When looking at functional pieces beside display works, choose a matte or raised finish and see how it responds to light.",
    "比较实用器物和展示作品时，挑一处哑光或浮凸表面观察它在光线下的变化。",
    "Confrontando pezzi d’uso e d’esposizione, scegli una finitura opaca o in rilievo e guarda come risponde alla luce."
  ]
} as const satisfies Record<PlaceId, readonly [string, string, string, string]>;
