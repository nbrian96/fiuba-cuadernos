import type { CompiledMcqItem, McqOptionKey } from "@/data/gdsiExamPrep";
import { compileMcqRichText } from "@/utils/mcqCompiler";

interface RawRedesMcq {
  id: string;
  number: number;
  prompt: string;
  options: Array<{ key: McqOptionKey; text: string }>;
  correctKey: McqOptionKey;
  justification: string;
}

const RAW_REDES_UNITS: Record<string, RawRedesMcq[]> = {
  u1: [
    {
      id: "redes-p1-q01",
      number: 1,
      prompt:
        "Si una señal analógica tiene una frecuencia máxima de $5\\text{ kHz}$ y se muestrea a $8\\text{ kHz}$, ¿qué ocurre?",
      options: [
        { key: "A", text: "Se duplica la relación señal a ruido sin distorsión." },
        {
          key: "B",
          text: "Se produce *aliasing* irreversible por incumplir $F_M \\ge 2 F_S$.",
        },
        { key: "C", text: "Se corrige automáticamente mediante A-Law." },
        { key: "D", text: "El canal pasa de modo TDM a FDM." },
      ],
      correctKey: "B",
      justification:
        "Nyquist exige $F_M \\ge 2 \\times 5\\text{ kHz} = 10\\text{ kHz}$; muestrear a $8\\text{ kHz}$ genera solapamiento espectral (*aliasing*).",
    },
    {
      id: "redes-p1-q02",
      number: 2,
      prompt:
        "En una trama PDH estándar europeo/argentino **E1**, los *timeslots* TS0 y TS16 se reservan respectivamente para:",
      options: [
        { key: "A", text: "Datos de usuario y control de flujo TCP." },
        { key: "B", text: "Alineación de trama (FAS) y señalización (CAS/CCS)." },
        { key: "C", text: "Banda de guarda y portadora piloto DMT." },
        { key: "D", text: "Paridad Hamming y checksum CRC-32." },
      ],
      correctKey: "B",
      justification:
        "En E1 (32 ranuras), TS0 transporta sincronismo/alineación de trama (FAS) y TS16 la señalización (CAS/CCS), dejando 30 canales útiles.",
    },
    {
      id: "redes-p1-q03",
      number: 3,
      prompt:
        "La tasa binaria exacta de una trama SDH **STM-1** (equivalente a SONET OC-3) es:",
      options: [
        { key: "A", text: "$2{,}048\\text{ Mbps}$" },
        { key: "B", text: "$51{,}84\\text{ Mbps}$" },
        { key: "C", text: "$155{,}52\\text{ Mbps}$" },
        { key: "D", text: "$622{,}08\\text{ Mbps}$" },
      ],
      correctKey: "C",
      justification:
        "$\\text{STM-1} = 9\\text{ filas} \\times 270\\text{ columnas} \\times 8\\text{ bits} \\times 8000\\text{ tramas/s} = 155{,}52\\text{ Mbps}$.",
    },
    {
      id: "redes-p1-q04",
      number: 4,
      prompt:
        "Para proteger una palabra de $M = 4$ bits de datos con Código Hamming corrigiendo 1 bit erróneo, ¿cuántos bits de paridad $K$ son necesarios y en qué posiciones se ubican?",
      options: [
        { key: "A", text: "$K = 2$, posiciones 1 y 2." },
        { key: "B", text: "$K = 3$, posiciones 1, 2 y 4." },
        { key: "C", text: "$K = 3$, posiciones 5, 6 y 7." },
        { key: "D", text: "$K = 4$, posiciones pares." },
      ],
      correctKey: "B",
      justification:
        "$2^3 = 8 \\ge 4 + 3 + 1 = 8$, y las paridades ocupan siempre las posiciones potencias de 2 ($1, 2, 4$).",
    },
    {
      id: "redes-p1-q05",
      number: 5,
      prompt:
        "En una red de acceso **HFC**, ¿qué equipo ubicado en el *Headend* gestiona los cablemódems bajo el estándar DOCSIS?",
      options: [
        { key: "A", text: "DSLAM" },
        { key: "B", text: "Splitter pasivo" },
        { key: "C", text: "CMTS" },
        { key: "D", text: "LSR MPLS" },
      ],
      correctKey: "C",
      justification:
        "El CMTS (*Cable Modem Termination System*) concentra los abonados coaxiales DOCSIS desde el *Headend*.",
    },
  ],
  u2: [
    {
      id: "redes-p1-q06",
      number: 6,
      prompt:
        "Según ANSI/TIA-568, la longitud máxima de un canal de cobre horizontal de $100\\text{ m}$ se compone de:",
      options: [
        { key: "A", text: "$80\\text{ m}$ de enlace permanente + $20\\text{ m}$ de *patch cords*." },
        {
          key: "B",
          text: "$90\\text{ m}$ de enlace permanente (cable sólido) + $10\\text{ m}$ de *patch cords* flexibles.",
        },
        {
          key: "C",
          text: "$100\\text{ m}$ de enlace permanente + hasta $15\\text{ m}$ de *patch cords*.",
        },
        { key: "D", text: "$55\\text{ m}$ en Cat 6A y $100\\text{ m}$ en Cat 8." },
      ],
      correctKey: "B",
      justification:
        "El límite de $100\\text{ m}$ se reparte estrictamente en $90\\text{ m}$ de cable sólido permanente más hasta $10\\text{ m}$ de *patch cords*.",
    },
    {
      id: "redes-p1-q07",
      number: 7,
      prompt:
        "Un Access Point Wi-Fi 6E corporativo requiere $45\\text{ W}$ efectivos en el dispositivo alimentado (PD). ¿Qué estándar PoE mínimo debe soportar el switch (PSE)?",
      options: [
        { key: "A", text: "IEEE 802.3af (PoE)" },
        { key: "B", text: "IEEE 802.3at (PoE+)" },
        {
          key: "C",
          text: "IEEE 802.3bt Tipo 3 (PoE++ 4 pares: $60\\text{ W}$ PSE / $51\\text{ W}$ PD)",
        },
        { key: "D", text: "Ninguno; PoE no supera los $30\\text{ W}$." },
      ],
      correctKey: "C",
      justification:
        "802.3at solo entrega $25{,}5\\text{ W}$ al PD; se necesita 802.3bt Tipo 3 ($51\\text{ W}$ garantizados en PD).",
    },
    {
      id: "redes-p1-q08",
      number: 8,
      prompt:
        "En fibra óptica, ¿qué ocurre al conectar un *patch cord* LC/UPC (azul) en un adaptador acoplado a una fibra LC/APC (verde)?",
      options: [
        { key: "A", text: "Funciona normalmente con $1\\text{ dB}$ extra de atenuación." },
        { key: "B", text: "Mejora la pérdida de retorno a $-65\\text{ dB}$." },
        {
          key: "C",
          text: "Genera pérdidas superiores a $30\\text{ dB}$ y daño físico en las férulas por el desajuste de $8^\\circ$.",
        },
        { key: "D", text: "El transceptor negocia automáticamente el ángulo vía PAM4." },
      ],
      correctKey: "C",
      justification:
        "UPC ($0^\\circ$) y APC ($8^\\circ$) son físicamente incompatibles; la brecha de aire provoca $>30\\text{ dB}$ de pérdida y daño mecánico.",
    },
    {
      id: "redes-p1-q09",
      number: 9,
      prompt:
        "¿Qué combinación tecnológica habilita enlaces de 400G/800G sobre distancias cortas de datacenter usando 2 bits por símbolo?",
      options: [
        { key: "A", text: "OM1 + LED + NRZ" },
        {
          key: "B",
          text: "OM5 (WBMMF) + SWDM4 ($850\\text{–}940\\text{ nm}$) + modulación PAM4 ($50\\text{ GBaud} = 100\\text{G/lane}$)",
        },
        { key: "C", text: "Cat 6 + CSMA/CD + DMT" },
        { key: "D", text: "PFCS + Digital Electricity + HDLC" },
      ],
      correctKey: "B",
      justification:
        "OM5 con SWDM4 (4 longitudes de onda) y PAM4 (2 bits/símbolo) alcanza $100\\text{ Gbps}$ por carril a $50\\text{ GBaud}$.",
    },
    {
      id: "redes-p1-q10",
      number: 10,
      prompt:
        "¿Qué tecnología permite llevar energía eléctrica segura sobre cableado de telecomunicaciones hasta $4{,}5\\text{ km}$ cortando la emisión en milisegundos ante una falla?",
      options: [
        { key: "A", text: "PoE 802.3at" },
        { key: "B", text: "Digital Electricity (Clase 4)" },
        { key: "C", text: "Cruce *spline* Cat 6A" },
        { key: "D", text: "Fibra oscura OS2" },
      ],
      correctKey: "B",
      justification:
        "Digital Electricity (Clase 4) transmite paquetes/pulsos monitoreados de energía seguros hasta $4{,}5\\text{ km}$.",
    },
  ],
  u3: [
    {
      id: "redes-p1-q11",
      number: 11,
      prompt:
        "¿Cuál es el tamaño máximo estándar de una trama Ethernet IEEE 802.3 cuando incluye una etiqueta VLAN IEEE 802.1Q?",
      options: [
        { key: "A", text: "1500 bytes" },
        { key: "B", text: "1518 bytes" },
        { key: "C", text: "1522 bytes" },
        { key: "D", text: "8000 bytes" },
      ],
      correctKey: "C",
      justification:
        "La trama estándar máxima de $1518\\text{ B}$ crece $4\\text{ B}$ al insertar el tag 802.1Q (`0x8100` + TCI) = $1522\\text{ B}$.",
    },
    {
      id: "redes-p1-q12",
      number: 12,
      prompt:
        "Al recibir una trama por el puerto 4 con MAC origen `AA:BB` y MAC destino desconocida `CC:DD`, ¿qué acciones realiza un switch L2?",
      options: [
        { key: "A", text: "Aprende `CC:DD` en el puerto 4 y descarta la trama." },
        {
          key: "B",
          text: "Aprende `AA:BB` en el puerto 4 y hace *flooding* por los demás puertos de la misma VLAN.",
        },
        { key: "C", text: "Consulta su tabla BGP y decrementa el TTL." },
        { key: "D", text: "Envía un mensaje ICMP *Destination Unreachable*." },
      ],
      correctKey: "B",
      justification:
        "El aprendizaje en tabla CAM siempre usa la **MAC origen**; al desconocer el destino, inunda (*flooding*) los demás puertos de esa VLAN.",
    },
    {
      id: "redes-p1-q13",
      number: 13,
      prompt:
        "¿Cuántas VLANs utilizables permite el campo VLAN ID de 12 bits del estándar IEEE 802.1Q y qué se necesita para comunicarlas entre sí?",
      options: [
        { key: "A", text: "256 VLANs; basta un hub en Capa 1." },
        {
          key: "B",
          text: "4094 VLANs; se requiere obligatoriamente un dispositivo de Capa 3 (router o switch L3).",
        },
        { key: "C", text: "4096 VLANs; basta configurar STP en el Root Bridge." },
        { key: "D", text: "1024 VLANs; se requiere PPP con CHAP." },
      ],
      correctKey: "B",
      justification:
        "$2^{12} = 4096$ menos los valores reservados 0 y 4095 = $4094$ VLANs; el ruteo inter-VLAN requiere Capa 3.",
    },
    {
      id: "redes-p1-q14",
      number: 14,
      prompt:
        "¿Qué protocolo WAN legacy eliminó la corrección de errores salto a salto de X.25 y conmuta tramas variables usando identificadores locales DLCI y bits FECN/BECN?",
      options: [
        { key: "A", text: "HDLC" },
        { key: "B", text: "ATM" },
        { key: "C", text: "Frame Relay" },
        { key: "D", text: "SONET" },
      ],
      correctKey: "C",
      justification:
        "Frame Relay conmuta por DLCI, usa tramas de hasta $\\sim 8000\\text{ B}$ y notifica congestión con FECN/BECN.",
    },
    {
      id: "redes-p1-q15",
      number: 15,
      prompt:
        "En una red MPLS, ¿qué operación sobre la etiqueta de 32 bits ejecutan los routers de núcleo **LSR (P)** al consultar la tabla LFIB?",
      options: [
        { key: "A", text: "*Push* y *Pop* exclusivamente." },
        { key: "B", text: "*Swap* (intercambio de etiqueta entrante por saliente)." },
        { key: "C", text: "Desencapsulado hasta Capa 4 para verificar puertos TCP." },
        { key: "D", text: "Fragmentación en celdas de 53 bytes." },
      ],
      correctKey: "B",
      justification:
        "Los bordes LER/PE ejecutan *Push* (ingreso) y *Pop* (egreso); los núcleos LSR/P solo hacen *Swap* consultando la LFIB.",
    },
  ],
  u4: [
    {
      id: "redes-p1-q16",
      number: 16,
      prompt:
        "En una arquitectura SDN, la comunicación entre el Controlador centralizado y los switches del plano de datos se realiza a través de la interfaz:",
      options: [
        { key: "A", text: "Northbound vía SNMP exclusivamente." },
        {
          key: "B",
          text: "Southbound mediante protocolos como OpenFlow, NETCONF o P4.",
        },
        { key: "C", text: "Cámara Cero mediante DOCSIS." },
        { key: "D", text: "ARP sobre Ethernet 802.1Q." },
      ],
      correctKey: "B",
      justification:
        "Southbound (OpenFlow, NETCONF, P4) programa el plano de datos; Northbound (REST/JSON) expone APIs a las aplicaciones.",
    },
    {
      id: "redes-p1-q17",
      number: 17,
      prompt:
        "¿Cuál es el tiempo máximo de indisponibilidad anual permitido por un nivel de resiliencia de \"cinco nueves\" ($99{,}999\\%$)?",
      options: [
        { key: "A", text: "$28{,}8\\text{ horas}$" },
        { key: "B", text: "$1{,}6\\text{ horas}$" },
        { key: "C", text: "$5{,}26\\text{ minutos}$" },
        { key: "D", text: "$52{,}6\\text{ segundos}$" },
      ],
      correctKey: "C",
      justification:
        "$0{,}001\\% \\times 525{,}600\\text{ min/año} \\approx 5{,}26\\text{ minutos/año}$.",
    },
    {
      id: "redes-p1-q18",
      number: 18,
      prompt:
        "¿Qué característica distingue específicamente a un Centro de Datos **Tier III** según el Uptime Institute?",
      options: [
        { key: "A", text: "Disponibilidad del $99{,}671\\%$ sin redundancia de generadores." },
        {
          key: "B",
          text: "Capacidad de **Mantenimiento Simultáneo** ($99{,}982\\%$, $1{,}6\\text{ h/año}$, $N+1$ y $\\ge 72\\text{ h}$ de combustible).",
        },
        {
          key: "C",
          text: "Dos distribuidoras eléctricas públicas independientes obligatorias en AMBA.",
        },
        { key: "D", text: "Uso obligatorio de topología bus coaxial." },
      ],
      correctKey: "B",
      justification:
        "Tier III garantiza mantenimiento concurrente sin interrupción de cargas ($99{,}982\\%$, $1{,}6\\text{ h/año}$, autonomía $\\ge 72\\text{ h}$).",
    },
    {
      id: "redes-p1-q19",
      number: 19,
      prompt:
        "En una topología **Spine & Leaf (Clos)** de un datacenter, el tráfico entre dos servidores alojados en distintos racks atraviesa:",
      options: [
        { key: "A", text: "Un número variable de saltos determinado por Spanning Tree." },
        {
          key: "B",
          text: "Exactamente 2 saltos de red (Leaf origen → Spine → Leaf destino) balanceados en L3 con ECMP.",
        },
        { key: "C", text: "Directamente un cable horizontal entre Leaf 1 y Leaf 2." },
        { key: "D", text: "Un túnel X.25 hasta el núcleo WAN." },
      ],
      correctKey: "B",
      justification:
        "La malla bipartita Clos asegura exactamente 2 saltos deterministas y todos los enlaces activos vía ECMP L3.",
    },
    {
      id: "redes-p1-q20",
      number: 20,
      prompt:
        "En la infraestructura de un clúster de IA, la red **Back-End** GPU-a-GPU se caracteriza por emplear:",
      options: [
        { key: "A", text: "ADSL y Frame Relay para minimizar costos." },
        {
          key: "B",
          text: "InfiniBand o RoCEv2 (IBTA Annex A17) con RDMA y comportamiento *lossless*.",
        },
        { key: "C", text: "STP 802.1D y tráfico estrictamente Norte-Sur." },
        { key: "D", text: "Celdas ATM UBR con *cell tax* del 10 %." },
      ],
      correctKey: "B",
      justification:
        "El Back-End de IA requiere RDMA y red *lossless* con InfiniBand o RoCEv2 (IBTA Annex A17).",
    },
  ],
  u5: [
    {
      id: "redes-p1-q21",
      number: 21,
      prompt:
        "En una cabecera IPv4, ¿qué valores del campo `Protocol` identifican respectivamente a ICMP, TCP y UDP?",
      options: [
        { key: "A", text: "80, 443 y 53" },
        { key: "B", text: "1, 6 y 17" },
        { key: "C", text: "4, 6 y 8" },
        { key: "D", text: "`0x0800`, `0x0806` y `0x86DD`" },
      ],
      correctKey: "B",
      justification: "En IPv4: `1` = ICMP, `6` = TCP, `17` = UDP.",
    },
    {
      id: "redes-p1-q22",
      number: 22,
      prompt: "¿Cuál de las siguientes afirmaciones sobre **IPv6** es verdadera?",
      options: [
        { key: "A", text: "Utiliza direcciones de 64 bits y mantiene el Broadcast local." },
        {
          key: "B",
          text: "Tiene cabecera fija de 40 bytes, elimina el Checksum de cabecera y prohíbe la fragmentación en routers intermedios.",
        },
        {
          key: "C",
          text: "Recalcula el Header Checksum en cada salto al decrementar el Hop Limit.",
        },
        { key: "D", text: "Solo puede transportarse sobre ATM AAL5." },
      ],
      correctKey: "B",
      justification:
        "IPv6 fija su cabecera en 40 B, quita el Checksum de cabecera y usa PMTUD en origen en vez de fragmentación intermedia.",
    },
    {
      id: "redes-p1-q23",
      number: 23,
      prompt:
        "Al encapsular paquetes IP sobre una red WAN **ATM (AAL5)**, el fenómeno conocido como *ATM cell tax* introduce un overhead aproximado del:",
      options: [
        { key: "A", text: "Menor al 1 %" },
        { key: "B", text: "Menor al 3 %" },
        { key: "C", text: "Alrededor del 10 %" },
        { key: "D", text: "Exactamente 50 %" },
      ],
      correctKey: "C",
      justification:
        "La segmentación en celdas de 53 B (48 B útiles) más relleno AAL5 consume ~10 % de overhead (*cell tax*), frente a menos del 3 % en POS/SDH.",
    },
    {
      id: "redes-p1-q24",
      number: 24,
      prompt:
        "Si una organización contrata **Fibra Oscura (*Dark Fiber*)** a un operador, ¿cuál es una desventaja operativa clave respecto a un servicio gestionado?",
      options: [
        { key: "A", text: "No puede superar los $64\\text{ kbps}$." },
        {
          key: "B",
          text: "El operador no provee monitoreo físico/óptico activo del enlace del cliente.",
        },
        { key: "C", text: "Impide utilizar direcciones IPv6." },
        { key: "D", text: "Obliga a emplear cabeceras HDLC propietarias." },
      ],
      correctKey: "B",
      justification:
        "Al alquilar solo el hilo pasivo sin electrónica del carrier, el cliente asume toda la iluminación y el monitoreo óptico.",
    },
    {
      id: "redes-p1-q25",
      number: 25,
      prompt:
        "¿Qué diferencia esencial separa al **Tránsito IP** del **Peering gratuito (*settlement-free*)**?",
      options: [
        {
          key: "A",
          text: "El Peering entrega la tabla global completa de Internet con SLA pago.",
        },
        {
          key: "B",
          text: "El Tránsito IP es pago, entrega la tabla global de Internet con SLA; el Peering intercambia solo prefijos propios/clientes bajo simetría ($\\le 2:1$).",
        },
        {
          key: "C",
          text: "El Peering solo funciona dentro de un mismo AS mediante iBGP.",
        },
        { key: "D", text: "El Tránsito IP no requiere BGP ni direcciones IP públicas." },
      ],
      correctKey: "B",
      justification:
        "Tránsito = pago + tabla global + SLA; Peering *settlement-free* = intercambio mutuo de prefijos propios/clientes con simetría $\\le 2:1$.",
    },
  ],
  u6: [
    {
      id: "redes-p1-q26",
      number: 26,
      prompt: "¿Cuál es el tamaño fijo de la cabecera de un datagrama **UDP**?",
      options: [
        { key: "A", text: "4 bytes" },
        { key: "B", text: "8 bytes" },
        { key: "C", text: "20 bytes" },
        { key: "D", text: "40 bytes" },
      ],
      correctKey: "B",
      justification:
        "La cabecera UDP mide exactamente 8 bytes fijos (Puerto Origen, Puerto Destino, Longitud y Checksum).",
    },
    {
      id: "redes-p1-q27",
      number: 27,
      prompt:
        "¿Cuál de los siguientes algoritmos de control de congestión TCP evita esperar a que se llenen las colas hasta provocar pérdidas, estimando directamente el ancho de banda del cuello de botella y el RTT mínimo?",
      options: [
        { key: "A", text: "Tahoe" },
        { key: "B", text: "Reno" },
        { key: "C", text: "BBR" },
        { key: "D", text: "CHAP" },
      ],
      correctKey: "C",
      justification:
        "BBR (*Bottleneck Bandwidth and Round-trip propagation time*) modela el enlace activamente sin depender de la pérdida de paquetes como señal principal.",
    },
    {
      id: "redes-p1-q28",
      number: 28,
      prompt:
        "¿Qué secuencia de mensajes corresponde al proceso completo de obtención de dirección IP dinámica mediante **DHCP**?",
      options: [
        { key: "A", text: "`SYN` → `SYN-ACK` → `ACK`" },
        { key: "B", text: "**DORA**: *Discover → Offer → Request → Acknowledge*" },
        { key: "C", text: "*Push → Swap → Pop*" },
        { key: "D", text: "`FIN` → `ACK` → `FIN` → `ACK`" },
      ],
      correctKey: "B",
      justification:
        "DHCP opera sobre UDP (puertos 67/68) con el ciclo de 4 pasos **DORA**.",
    },
    {
      id: "redes-p1-q29",
      number: 29,
      prompt:
        "La conversión de codificación de caracteres (EBCDIC/UTF-8), la notación ASN.1, la compresión *lossless/lossy* y el cifrado TLS corresponden en el modelo OSI a la:",
      options: [
        { key: "A", text: "Capa 4 (Transporte)" },
        { key: "B", text: "Capa 5 (Sesión)" },
        { key: "C", text: "Capa 6 (Presentación)" },
        { key: "D", text: "Capa 7 (Aplicación)" },
      ],
      correctKey: "C",
      justification:
        "Traducción/sintaxis, compresión y cifrado son las tres funciones clásicas de la Capa 6 (Presentación).",
    },
    {
      id: "redes-p1-q30",
      number: 30,
      prompt:
        "¿Cómo permite **QUIC (RFC 9000)** que una videollamada o descarga continúe sin cortarse cuando un smartphone cambia de Wi-Fi a 5G?",
      options: [
        { key: "A", text: "Renegociando un nuevo 3-Way Handshake TCP en cada router." },
        {
          key: "B",
          text: "Identificando la sesión mediante un **Connection ID** lógico independiente de la IP y el puerto.",
        },
        { key: "C", text: "Desactivando el cifrado TLS 1.3 durante el traspaso." },
        { key: "D", text: "Usando direcciones MAC fijas de extremo a extremo." },
      ],
      correctKey: "B",
      justification:
        "El *Connection ID* desacopla la sesión de la tupla IP/puerto, habilitando migración de conexión transparente.",
    },
  ],
  u7: [
    {
      id: "redes-p1-q31",
      number: 31,
      prompt:
        "Una sede posee $N_{\\text{total}} = 60$ usuarios y factor de concurrencia $C = 40\\%$. ¿Cuál es el tráfico agregado únicamente de los usuarios si aplicamos los perfiles completos FIUBA ($0{,}4$ IT + $1{,}5$ Internet + $1{,}0$ Tiempo Real)?",
      options: [
        { key: "A", text: "$24{,}0\\text{ Mbps}$" },
        { key: "B", text: "$69{,}6\\text{ Mbps}$" },
        { key: "C", text: "$174{,}0\\text{ Mbps}$" },
        { key: "D", text: "$100{,}8\\text{ Mbps}$" },
      ],
      correctKey: "B",
      justification:
        "$N_c = 60 \\times 0{,}40 = 24$; consumo unitario $= 0{,}4 + 1{,}5 + 1{,}0 = 2{,}9\\text{ Mbps}$; $24 \\times 2{,}9 = 69{,}6\\text{ Mbps}$.",
    },
    {
      id: "redes-p1-q32",
      number: 32,
      prompt:
        "Si el tráfico base de una red agroindustrial resulta $BW_{\\text{base}} = 160{,}0\\text{ Mbps}$ y se exige un margen de seguridad y crecimiento del $+35\\%$, el ancho de banda final requerido es:",
      options: [
        { key: "A", text: "$195{,}0\\text{ Mbps}$" },
        { key: "B", text: "$216{,}0\\text{ Mbps}$" },
        { key: "C", text: "$224{,}0\\text{ Mbps}$" },
        { key: "D", text: "$240{,}0\\text{ Mbps}$" },
      ],
      correctKey: "B",
      justification: "$160{,}0 \\times 1{,}35 = 216{,}0\\text{ Mbps}$.",
    },
    {
      id: "redes-p1-q33",
      number: 33,
      prompt:
        "En el dimensionamiento de la **Sucursal Bancaria** ($BW_{\\text{base}} = 72{,}6\\text{ Mbps}$, margen $+50\\%$), ¿cuál es el ancho de banda final y por qué se exige doble enlace disjunto?",
      options: [
        {
          key: "A",
          text: "$108{,}9\\text{ Mbps}$; para garantizar continuidad operativa ante cortes de fibra o fallas del carrier primario.",
        },
        { key: "B", text: "$122{,}6\\text{ Mbps}$; para reducir el costo de licencias SNMP." },
        {
          key: "C",
          text: "$94{,}38\\text{ Mbps}$; para habilitar broadcast entre sucursales.",
        },
        { key: "D", text: "$145{,}2\\text{ Mbps}$; para eliminar el uso de VLANs." },
      ],
      correctKey: "A",
      justification:
        "$72{,}6 \\times 1{,}50 = 108{,}9\\text{ Mbps}$; en entidades financieras la alta disponibilidad exige redundancia por carrier y ruta física disjunta.",
    },
    {
      id: "redes-p1-q34",
      number: 34,
      prompt:
        "En una red corporativa convergente con tráfico SCADA (OT), VoIP, ERP (IT) e Internet, ¿qué prioridad QoS corresponde asignar al tráfico de navegación Web / SaaS general?",
      options: [
        { key: "A", text: "Prioridad estricta superior a VoIP." },
        {
          key: "B",
          text: "*Best Effort* (idealmente con *Internet Breakout* local en las sucursales).",
        },
        { key: "C", text: "Exclusivamente sobre canales E1 TDM." },
        { key: "D", text: "Sin segmentación junto a la VLAN de PLCs industriales." },
      ],
      correctKey: "B",
      justification:
        "Internet general se clasifica como *Best Effort* para que nunca degrade VoIP, ERP ni SCADA; el breakout local evita congestionar la WAN central.",
    },
    {
      id: "redes-p1-q35",
      number: 35,
      prompt:
        "En el **Campus Hospitalario** ($N_{\\text{total}} = 120$, $C = 30\\%$, $BW_{\\text{base}} = 133{,}6\\text{ Mbps}$, margen $+40\\%$), el requerimiento final es $187{,}04\\text{ Mbps}$. ¿Cuál es la recomendación de ingeniería más adecuada?",
      options: [
        { key: "A", text: "Contratar un enlace asimétrico ADSL de $100\\text{ Mbps}$ compartidos." },
        {
          key: "B",
          text: "Contratar un enlace dedicado simétrico sobre fibra de $200\\text{ a }250\\text{ Mbps}$ con respaldo redundante, VLAN clínica aislada y QoS.",
        },
        { key: "C", text: "Contratar un enlace de $150\\text{ Mbps}$ porque $133{,}6 < 150$." },
        {
          key: "D",
          text: "Eliminar el margen del $40\\%$ para ahorrar costos en telemetría crítica.",
        },
      ],
      correctKey: "B",
      justification:
        "Siempre se contrata el circuito simétrico comercial superior al $BW_{\\text{final}}$ ($187{,}04\\text{ Mbps} \\implies 200\\text{–}250\\text{ Mbps}$) con redundancia y aislamiento clínico.",
    },
  ],
};

const COMPILED_REDES_UNITS: Record<string, CompiledMcqItem[]> = Object.fromEntries(
  Object.entries(RAW_REDES_UNITS).map(([unitId, items]) => [
    unitId,
    items.map((q) => ({
      id: q.id,
      number: q.number,
      promptHtml: compileMcqRichText(q.prompt),
      options: q.options.map((opt) => ({
        key: opt.key,
        html: compileMcqRichText(opt.text),
      })),
      correctKey: q.correctKey,
      justificationHtml: compileMcqRichText(q.justification),
    })),
  ]),
);

export function getCompiledRedesPrimerParcialUnit(unitId: string): CompiledMcqItem[] {
  const found = COMPILED_REDES_UNITS[unitId];
  if (!found) {
    throw new Error(`Unidad de Redes Primer Parcial no encontrada: '${unitId}'`);
  }
  return found;
}

export function getCompiledRedesPrimerParcialUnits(): Record<string, CompiledMcqItem[]> {
  return COMPILED_REDES_UNITS;
}
