(() => {
  'use strict';

  // Português é o texto-base do HTML. As colunas abaixo são inglês e espanhol.
  const traducoes = {
  "Lopes Glass: treinamento e consultoria para otimizar os processos de inspeção de embalagens de vidro. Atendimento em todo o Brasil e no mundo.": [
    "Lopes Glass offers training and consulting to improve glass container inspection processes in Brazil and worldwide.",
    "Lopes Glass ofrece formación y consultoría para optimizar los procesos de inspección de envases de vidrio en Brasil y en todo el mundo."
  ],
  "Lopes Glass · Demonstração": [
    "Lopes Glass · Demo",
    "Lopes Glass · Demostración"
  ],
  "Lopes Glass, início": [
    "Lopes Glass, home",
    "Lopes Glass, inicio"
  ],
  "Início": [
    "Home",
    "Inicio"
  ],
  "Sobre": [
    "About",
    "Nosotros"
  ],
  "Serviços": [
    "Services",
    "Servicios"
  ],
  "Tecnologias": [
    "Technologies",
    "Tecnologías"
  ],
  "Contato": [
    "Contact",
    "Contacto"
  ],
  "Fale conosco": [
    "Contact us",
    "Contáctenos"
  ],
  "Abrir menu": [
    "Open menu",
    "Abrir menú"
  ],
  "Treinamento": [
    "Training",
    "Formación"
  ],
  "Consultoria": [
    "Consulting",
    "Consultoría"
  ],
  "Otimização": [
    "Optimization",
    "Optimización"
  ],
  "Espaço do vídeo · media/video-inicial.mp4": [
    "Video area · media/video-inicial.mp4",
    "Área de video · media/video-inicial.mp4"
  ],
  "Pausar vídeo": [
    "Pause video",
    "Pausar video"
  ],
  "Reproduzir vídeo": [
    "Play video",
    "Reproducir video"
  ],
  "Linha de inspeção": [
    "Inspection line",
    "Línea de inspección"
  ],
  "Inspeção visual": [
    "Visual inspection",
    "Inspección visual"
  ],
  "Cada garrafa é inspecionada em movimento": [
    "Every bottle inspected on the move",
    "Cada botella se inspecciona en movimiento"
  ],
  "Treinamento · Consultoria · Otimização": [
    "Training · Consulting · Optimization",
    "Formación · Consultoría · Optimización"
  ],
  "Treinamento e consultoria para a indústria vidreira": [
    "Training and consulting for the glass industry",
    "Formación y consultoría para la industria del vidrio"
  ],
  "Conhecimento técnico para uma": [
    "Technical expertise for",
    "Conocimiento técnico para una"
  ],
  "inspeção mais eficiente.": [
    "more efficient inspection.",
    "inspección más eficiente."
  ],
  "A Lopes Glass apoia vidreiras na otimização dos processos de inspeção, com capacitação de equipes e consultoria aplicada à linha.": [
    "Lopes Glass helps glass manufacturers improve their inspection processes through team training and production line consulting.",
    "Lopes Glass ayuda a los fabricantes de vidrio a optimizar sus procesos de inspección con formación para los equipos y consultoría aplicada a la línea."
  ],
  "Conversar sobre minha operação": [
    "Discuss my operation",
    "Hablar sobre mi operación"
  ],
  "Iniciativa Lopes Glass": [
    "A Lopes Glass initiative",
    "Iniciativa de Lopes Glass"
  ],
  "Capacitação técnica e operacional em inspeção.": [
    "Technical and operational training in inspection.",
    "Formación técnica y operativa en inspección."
  ],
  "Conhecer os treinamentos →": [
    "Explore training →",
    "Ver la formación →"
  ],
  "Serviço": [
    "Service",
    "Servicio"
  ],
  "Consultoria em inspeção": [
    "Inspection consulting",
    "Consultoría en inspección"
  ],
  "Análise técnica do processo para identificar oportunidades, orientar decisões e apoiar melhorias na rotina de inspeção.": [
    "Technical process analysis to identify opportunities, guide decisions and improve inspection routines.",
    "Análisis técnico del proceso para identificar oportunidades, orientar decisiones y mejorar la rutina de inspección."
  ],
  "Ver consultoria →": [
    "Explore consulting →",
    "Ver consultoría →"
  ],
  "Otimização de máquinas": [
    "Machine optimization",
    "Optimización de máquinas"
  ],
  "Acompanhamento técnico para ajustar equipamentos, reduzir variações e ampliar a estabilidade da inspeção na linha.": [
    "Technical support to adjust equipment, reduce variation and improve the stability of inspection on the line.",
    "Acompañamiento técnico para ajustar los equipos, reducir variaciones y mejorar la estabilidad de la inspección en línea."
  ],
  "Ver otimização →": [
    "Explore optimization →",
    "Ver optimización →"
  ],
  "Treinamento técnico": [
    "Technical training",
    "Formación técnica"
  ],
  "Capacitação prática para equipes de inspeção, conectando conhecimento técnico, operação e qualidade na indústria vidreira.": [
    "Hands-on training for inspection teams that brings together technical knowledge, operations and quality in the glass industry.",
    "Formación práctica para los equipos de inspección que integra conocimientos técnicos, operación y calidad en la industria del vidrio."
  ],
  "Ver treinamentos →": [
    "Explore training →",
    "Ver la formación →"
  ],
  "A empresa é focada em inspeção.": [
    "We specialize in inspection.",
    "Nos especializamos en inspección."
  ],
  "Treinamento e consultoria para otimizar os processos de inspeção em vidreiras.": [
    "Training and consulting to improve inspection processes at glass plants.",
    "Formación y consultoría para optimizar los procesos de inspección en plantas de vidrio."
  ],
  "Há 10 anos, Daniel atua na indústria do vidro. Sua experiência com manutenção e inspeção de embalagens de vidro lhe mostrou como uma falha recorrente pode afetar toda a linha e como um ajuste bem documentado facilita o trabalho de quem opera a máquina no turno seguinte.": [
    "Daniel has worked in the glass industry for 10 years. His experience in maintenance and glass container inspection has shown him how recurring faults can affect the entire line and how a well-documented adjustment helps the operator on the next shift.",
    "Daniel lleva 10 años trabajando en la industria del vidrio. Su experiencia en mantenimiento e inspección de envases de vidrio le ha mostrado cómo una falla recurrente puede afectar a toda la línea y cómo un ajuste bien documentado facilita el trabajo del operador del turno siguiente."
  ],
  "Essa experiência é a base da Lopes Glass. Daniel apoia equipes de manutenção, produção e qualidade na investigação de paradas, na revisão de ajustes e na análise de rejeições. Seu trabalho começa ouvindo quem opera o equipamento, observando o comportamento da máquina e consultando o histórico de falhas para orientar os próximos passos.": [
    "That experience is the foundation of Lopes Glass. Daniel helps maintenance, production and quality teams investigate downtime, review settings and analyze rejects. He starts by listening to equipment operators, observing machine behavior and reviewing fault history to guide the next steps.",
    "Esa experiencia es la base de Lopes Glass. Daniel ayuda a los equipos de mantenimiento, producción y calidad a investigar paradas, revisar ajustes y analizar rechazos. Su trabajo empieza por escuchar a los operadores, observar el comportamiento de la máquina y consultar el historial de fallas para orientar los pasos siguientes."
  ],
  "O objetivo é ajudar cada equipe a entender o que está acontecendo na linha e incorporar esse aprendizado à rotina, da troca de formato à manutenção preventiva.": [
    "The goal is to help each team understand what is happening on the line and apply what they learn to their daily work, from format changeovers to preventive maintenance.",
    "El objetivo es ayudar a cada equipo a entender lo que ocurre en la línea e incorporar ese aprendizaje a su rutina, desde los cambios de formato hasta el mantenimiento preventivo."
  ],
  "Fundador": [
    "Founder",
    "Fundador"
  ],
  "Setor": [
    "Industry",
    "Sector"
  ],
  "Indústria vidreira": [
    "Glass industry",
    "Industria del vidrio"
  ],
  "Foco": [
    "Focus",
    "Especialidad"
  ],
  "Processos de inspeção de embalagens de vidro": [
    "Glass container inspection processes",
    "Procesos de inspección de envases de vidrio"
  ],
  "Atendimento": [
    "Service area",
    "Cobertura"
  ],
  "Atendimento em todo o Brasil e no mundo": [
    "Serving Brazil and the rest of the world",
    "Atención en todo Brasil y en el resto del mundo"
  ],
  "Especialista nas maiores marcas do mercado": [
    "Expertise in leading brands",
    "Especialistas en las principales marcas del mercado"
  ],
  "Bucher Emhart Glass · inspeção visual do corpo do recipiente": [
    "Bucher Emhart Glass · visual inspection of container bodies",
    "Bucher Emhart Glass · inspección visual del cuerpo del envase"
  ],
  "Abrir →": [
    "Open →",
    "Abrir →"
  ],
  "Inspeção automatizada de embalagens de vidro": [
    "Automated glass container inspection",
    "Inspección automatizada de envases de vidrio"
  ],
  "Roift e EVO": [
    "Roift and EVO",
    "Roift y EVO"
  ],
  "Pontos de inspeção da embalagem": [
    "Container inspection points",
    "Puntos de inspección del envase"
  ],
  "Ponta fria · inspeção em linha": [
    "Cold end · inline inspection",
    "Extremo frío · inspección en línea"
  ],
  "Cada ponto da embalagem é verificado.": [
    "Every part of the container checked.",
    "Cada parte del envase, verificada."
  ],
  "Inspeção · Boca · Gargalo · Corpo · Fundo · Inspeção · Boca · Gargalo · Corpo · Fundo ·": [
    "Inspection · Finish · Neck · Body · Base · Inspection · Finish · Neck · Body · Base ·",
    "Inspección · Boca · Cuello · Cuerpo · Base · Inspección · Boca · Cuello · Cuerpo · Base ·"
  ],
  "Boca e acabamento": [
    "Mouth and finish",
    "Boca y acabado"
  ],
  "Gargalo e ombro": [
    "Neck and shoulder",
    "Cuello y hombro"
  ],
  "Corpo e espessura": [
    "Body and thickness",
    "Cuerpo y espesor"
  ],
  "Fundo e dimensões": [
    "Base and dimensions",
    "Base y dimensiones"
  ],
  "Vamos falar da sua inspeção?": [
    "Let's talk about your inspection process",
    "Hablemos de su proceso de inspección"
  ],
  "E-mail": [
    "Email",
    "Correo electrónico"
  ],
  "· E-mail": [
    "· Email",
    "· Correo electrónico"
  ],
  "No Brasil e no mundo": [
    "Throughout Brazil and worldwide",
    "En todo Brasil y en el mundo"
  ],
  "Treinamento técnico-operacional": [
    "Technical and operational training",
    "Formación técnica y operativa"
  ],
  "A Universidade Vidreira é uma iniciativa de capacitação técnico-operacional voltada à realidade da inspeção na indústria vidreira. Os treinamentos conectam conhecimento, prática de linha e qualidade para apoiar decisões mais seguras no dia a dia.": [
    "Glass Academy offers technical and operational training tailored to inspection in the glass industry. Courses bring together knowledge, hands-on production line practice and quality control to support sound day-to-day decisions.",
    "La Academia del Vidrio es una iniciativa de formación técnica y operativa adaptada a la inspección en la industria del vidrio. Los cursos integran conocimientos, práctica en línea y control de calidad para tomar decisiones más seguras en el día a día."
  ],
  "Quero saber dos treinamentos": [
    "Ask about training",
    "Consultar sobre la formación"
  ],
  "Universidade Vidreira": [
    "Glass Academy",
    "Academia del Vidrio"
  ],
  "Logo da Universidade Vidreira": [
    "Glass Academy logo",
    "Logotipo de la Academia del Vidrio"
  ],
  "Conteúdos": [
    "Course content",
    "Contenidos"
  ],
  "Programas desenvolvidos conforme o tema e a necessidade da operação, abordando fundamentos de inspeção, identificação de defeitos, leitura do processo, boas práticas e qualidade da embalagem.": [
    "Programs tailored to the topic and the needs of each operation, covering inspection fundamentals, defect identification, process assessment, best practices and container quality.",
    "Programas adaptados al tema y a las necesidades de la operación, con fundamentos de inspección, identificación de defectos, evaluación del proceso, buenas prácticas y calidad del envase."
  ],
  "Para quem": [
    "Who it is for",
    "A quién va dirigido"
  ],
  "Operadores, inspetores, técnicos, lideranças de produção, manutenção e profissionais de qualidade que atuam na rotina de inspeção e fabricação de embalagens de vidro.": [
    "Operators, inspectors, technicians, production supervisors, maintenance teams and quality professionals involved in glass container manufacturing and inspection.",
    "Operadores, inspectores, técnicos, responsables de producción, equipos de mantenimiento y profesionales de calidad que participan en la fabricación e inspección de envases de vidrio."
  ],
  "Modalidades": [
    "Training formats",
    "Modalidades"
  ],
  "Treinamentos presenciais na operação, on-line ou híbridos, definidos conforme o público, a disponibilidade da equipe e os objetivos de cada empresa.": [
    "On-site, online or hybrid training tailored to the audience, team availability and company objectives.",
    "Formación presencial en planta, en línea o híbrida, según los participantes, la disponibilidad del equipo y los objetivos de cada empresa."
  ],
  "Treinamentos": [
    "Training courses",
    "Cursos de formación"
  ],
  "Inspeção visual de embalagens": [
    "Visual container inspection",
    "Inspección visual de envases"
  ],
  "Capacitação voltada à leitura de imagens, identificação de defeitos e interpretação dos resultados da inspeção visual de garrafas.": [
    "Training in reading images, identifying defects and interpreting visual bottle inspection results.",
    "Formación en lectura de imágenes, identificación de defectos e interpretación de resultados de la inspección visual de botellas."
  ],
  "Operação e ajustes de máquinas de inspeção": [
    "Inspection machine operation and adjustment",
    "Operación y ajuste de máquinas de inspección"
  ],
  "Treinamento para apoiar a rotina operacional, trocas de produto, ajustes básicos, interpretação de alarmes e estabilidade do processo de inspeção.": [
    "Training on daily operations, product changeovers, basic adjustments, alarm interpretation and keeping the inspection process stable.",
    "Formación sobre la rutina operativa, los cambios de producto, los ajustes básicos, la interpretación de alarmas y la estabilidad del proceso de inspección."
  ],
  "Inspeção rotativa e controle de qualidade": [
    "Rotary inspection and quality control",
    "Inspección rotativa y control de calidad"
  ],
  "Visão aplicada sobre inspeção em carrossel, controles dimensionais, detecção de defeitos e uso dos dados para melhorar decisões na linha.": [
    "A practical look at carousel inspection, dimensional checks, defect detection and using data to make better decisions on the line.",
    "Enfoque práctico de la inspección en carrusel, los controles dimensionales, la detección de defectos y el uso de datos para mejorar las decisiones en la línea."
  ],
  "Falar com a Lopes Glass": [
    "Talk to Lopes Glass",
    "Hablar con Lopes Glass"
  ],
  "Veja também": [
    "See also",
    "Vea también"
  ],
  "Equipamentos Emhart": [
    "Emhart equipment",
    "Equipos Emhart"
  ],
  "Máquinas Tiama": [
    "Tiama machines",
    "Máquinas Tiama"
  ],
  "Consultoria para otimização dos processos de inspeção em vidreiras. O primeiro passo é uma conversa sobre a sua operação e o que ela precisa.": [
    "Consulting to improve inspection processes at glass plants. We begin with a conversation about your operation and its needs.",
    "Consultoría para optimizar los procesos de inspección en plantas de vidrio. El primer paso es conversar sobre su operación y sus necesidades."
  ],
  "Foto real de atendimento na linha": [
    "Photo of on-site support on the line",
    "Foto de asistencia técnica en la línea"
  ],
  "Assuntos para a conversa": [
    "Topics to discuss",
    "Temas para conversar"
  ],
  "Processos de inspeção da linha": [
    "Line inspection processes",
    "Procesos de inspección de la línea"
  ],
  "Equipamentos instalados": [
    "Installed equipment",
    "Equipos instalados"
  ],
  "Capacitação da equipe": [
    "Team training",
    "Formación del equipo"
  ],
  "Ajustes e rotina de operação": [
    "Adjustments and operating routines",
    "Ajustes y rutina operativa"
  ],
  "Como funciona": [
    "How it works",
    "Cómo funciona"
  ],
  "A empresa conta como é a operação e o que precisa.": [
    "The company describes its operation and what it needs.",
    "La empresa explica cómo funciona su operación y qué necesita."
  ],
  "Entendimento": [
    "Assessment",
    "Evaluación"
  ],
  "Análise técnica do processo e dos equipamentos instalados na linha.": [
    "Technical assessment of the process and equipment installed on the line.",
    "Análisis técnico del proceso y de los equipos instalados en la línea."
  ],
  "Proposta": [
    "Proposal",
    "Propuesta"
  ],
  "Plano de trabalho com escopo, formato e etapas combinados com a empresa.": [
    "A work plan with the scope, format and stages agreed with the company.",
    "Plan de trabajo con el alcance, el formato y las etapas acordados con la empresa."
  ],
  "Acompanhamento": [
    "Ongoing support",
    "Acompañamiento"
  ],
  "Acompanhamento técnico presencial, on-line ou híbrido, com orientação à equipe.": [
    "On-site, online or hybrid technical support and guidance for the team.",
    "Acompañamiento técnico presencial, en línea o híbrido, con orientación para el equipo."
  ],
  "Otimização de máquinas e processos": [
    "Machine and process optimization",
    "Optimización de máquinas y procesos"
  ],
  "Acompanhamento técnico para estabilizar a rotina de inspeção, identificar oportunidades de melhoria e apoiar ajustes que tornem o equipamento mais consistente para a operação.": [
    "Technical support to stabilize inspection routines, identify improvements and make adjustments for more consistent equipment performance.",
    "Acompañamiento técnico para estabilizar la rutina de inspección, detectar oportunidades de mejora y apoyar los ajustes que den mayor estabilidad al equipo."
  ],
  "Falar sobre meus equipamentos": [
    "Discuss my equipment",
    "Hablar sobre mis equipos"
  ],
  "Foto real de máquina de inspeção": [
    "Photo of an inspection machine",
    "Foto de una máquina de inspección"
  ],
  "Acompanhamento da operação em campo, com observação da rotina, leitura de ocorrências, resultados de inspeção e necessidades da linha. A frequência e a duração são definidas conforme o cenário de cada cliente.": [
    "On-site support that reviews operating routines, incidents, inspection results and line requirements. Frequency and duration depend on the needs of each customer.",
    "Acompañamiento en planta que incluye la observación de la rutina, la revisión de incidencias, los resultados de inspección y las necesidades de la línea. La frecuencia y la duración se definen según la situación de cada cliente."
  ],
  "Ajustes": [
    "Adjustments",
    "Ajustes"
  ],
  "Orientação para regulagens operacionais e parâmetros relacionados à inspeção, considerando produto, processo, recorrência de defeitos e configuração instalada.": [
    "Guidance on operating settings and inspection parameters based on the product, process, recurring defects and installed configuration.",
    "Orientación sobre ajustes operativos y parámetros de inspección según el producto, el proceso, la recurrencia de defectos y la configuración instalada."
  ],
  "Análise conjunta de oportunidades para reduzir instabilidades, melhorar a utilização dos recursos de inspeção e apoiar decisões técnicas com base nos resultados da operação.": [
    "A joint review of opportunities to reduce instability, make better use of inspection capabilities and support technical decisions based on operating results.",
    "Análisis conjunto de oportunidades para reducir la inestabilidad, aprovechar mejor los recursos de inspección y respaldar las decisiones técnicas con los resultados de la operación."
  ],
  "Equipamentos Bucher Emhart Glass": [
    "Bucher Emhart Glass equipment",
    "Equipos Bucher Emhart Glass"
  ],
  "As máquinas de inspeção da Emhart fazem parte do controle de qualidade na ponta fria das linhas de produção de garrafas, potes e frascos de vidro. Após o recozimento e o resfriamento, as embalagens são inspecionadas em linha. Conforme a configuração do equipamento, câmeras, sensores e dispositivos de medição verificam a integridade e as dimensões das peças. As embalagens fora dos critérios definidos podem ser rejeitadas automaticamente antes da expedição.": [
    "Emhart inspection machines support cold-end quality control on production lines for glass bottles, jars and vials. Containers are inspected inline after annealing and cooling. Depending on the equipment configuration, cameras, sensors and measuring devices check container integrity and dimensions. Containers outside the specified limits can be rejected automatically before shipping.",
    "Las máquinas de inspección de Emhart forman parte del control de calidad en el extremo frío de las líneas de producción de botellas, tarros y frascos de vidrio. Después del recocido y el enfriamiento, los envases se inspeccionan en línea. Según la configuración del equipo, las cámaras, los sensores y los dispositivos de medición verifican su integridad y dimensiones. Los envases que no cumplen los criterios establecidos pueden rechazarse de forma automática antes del envío."
  ],
  "Falar sobre máquinas Emhart": [
    "Discuss Emhart machines",
    "Hablar sobre las máquinas Emhart"
  ],
  "Foto real do equipamento em operação": [
    "Photo of the equipment in operation",
    "Foto del equipo en funcionamiento"
  ],
  "O que inspeciona": [
    "What it inspects",
    "Qué inspecciona"
  ],
  "Inspeção visual do recipiente. Conforme a configuração, as máquinas verificam o corpo, a boca e o fundo da embalagem para identificar defeitos e desvios dimensionais.": [
    "Visual container inspection. Depending on the configuration, the machines check the body, finish and base for defects and dimensional deviations.",
    "Inspección visual del envase. Según la configuración, las máquinas verifican el cuerpo, la boca y la base para detectar defectos y desviaciones dimensionales."
  ],
  "Como a Lopes Glass atua": [
    "How Lopes Glass helps",
    "Cómo ayuda Lopes Glass"
  ],
  "Apoia o diagnóstico de falhas, a revisão dos ajustes de inspeção e a investigação de rejeições indevidas.": [
    "Lopes Glass helps diagnose faults, review inspection settings and investigate false rejects.",
    "Lopes Glass ayuda a diagnosticar fallas, revisar los ajustes de inspección e investigar rechazos indebidos."
  ],
  "Orientação aos operadores sobre ajustes de inspeção, trocas de formato e análise de rejeições.": [
    "Guidance for operators on inspection settings, format changeovers and reject analysis.",
    "Orientación para operadores sobre ajustes de inspección, cambios de formato y análisis de rechazos."
  ],
  "As máquinas de inspeção da Tiama atuam no controle de qualidade de garrafas, potes e frascos de vidro na ponta fria da linha. Após o resfriamento, as embalagens passam por sistemas de visão e medição que verificam se elas atendem aos critérios de qualidade definidos para cada produto. Dependendo da configuração, o sistema também pode associar os defeitos ao número do molde, ajudando a equipe a investigar a origem de ocorrências repetidas.": [
    "Tiama inspection machines perform quality checks on glass bottles, jars and vials at the cold end of the line. After cooling, the containers pass through vision and measurement systems that check whether they meet the quality criteria for each product. Depending on the configuration, the system can also link defects to mold numbers to help the team trace recurring issues.",
    "Las máquinas de inspección de Tiama controlan la calidad de botellas, tarros y frascos de vidrio en el extremo frío de la línea. Tras el enfriamiento, los envases pasan por sistemas de visión y medición que verifican si cumplen los criterios de calidad de cada producto. Según la configuración, el sistema también puede asociar los defectos al número de molde para ayudar al equipo a investigar el origen de las incidencias recurrentes."
  ],
  "Falar sobre máquinas Tiama": [
    "Discuss Tiama machines",
    "Hablar sobre las máquinas Tiama"
  ],
  "Conforme a configuração, verifica o corpo, o gargalo, a boca e o fundo da embalagem. Pode identificar trincas, desvios dimensionais e variações na espessura do vidro.": [
    "Depending on the configuration, the equipment checks the body, neck, finish and base. It can detect cracks, dimensional deviations and variations in glass thickness.",
    "Según la configuración, el equipo verifica el cuerpo, el cuello, la boca y la base del envase. Puede detectar grietas, desviaciones dimensionales y variaciones en el espesor del vidrio."
  ],
  "Apoia o diagnóstico de falhas, a revisão dos ajustes de câmeras e sensores e a investigação de rejeições indevidas.": [
    "Lopes Glass helps diagnose faults, review camera and sensor settings and investigate false rejects.",
    "Lopes Glass ayuda a diagnosticar fallas, revisar los ajustes de cámaras y sensores e investigar rechazos indebidos."
  ],
  "Configurações": [
    "Equipment settings",
    "Configuración"
  ],
  "Configurações com orientação prática para operadores sobre trocas de formato, verificação dos ajustes de inspeção e interpretação dos alarmes e das rejeições.": [
    "Equipment setup with hands-on guidance for operators on format changeovers, checking inspection settings and interpreting alarms and rejects.",
    "Configuración de los equipos con orientación práctica para operadores sobre cambios de formato, verificación de los ajustes de inspección e interpretación de alarmas y rechazos."
  ],
  "Tiama é marca de seu respectivo fabricante, citada apenas para indicar os equipamentos com que a Lopes Glass trabalha.": [
    "Tiama is a trademark of its manufacturer and identifies equipment that Lopes Glass works with.",
    "Tiama es una marca de su fabricante y se menciona para identificar los equipos con los que trabaja Lopes Glass."
  ],
  "Equipamentos Roift e EVO": [
    "Roift and EVO equipment",
    "Equipos Roift y EVO"
  ],
  "Atuação técnica voltada a equipamentos de inspeção e controle de qualidade, com suporte à operação, acompanhamento de rotina e melhoria contínua dos processos da linha.": [
    "Technical services for inspection and quality control equipment, including operating support, routine monitoring and continuous improvement of line processes.",
    "Servicios técnicos para equipos de inspección y control de calidad, con asistencia operativa, seguimiento de la rutina y mejora continua de los procesos de la línea."
  ],
  "Falar sobre Roift e EVO": [
    "Discuss Roift and EVO",
    "Hablar sobre Roift y EVO"
  ],
  "Modelos atendidos": [
    "Models supported",
    "Modelos atendidos"
  ],
  "Recursos": [
    "Capabilities",
    "Funciones"
  ],
  "Inspeção por câmeras e medições aplicadas ao corpo, ombro, fundo, boca e gargalo das embalagens. Os recursos utilizados variam conforme a configuração instalada em cada linha.": [
    "Camera inspection and measurements of the body, shoulder, base, finish and neck. Available capabilities depend on the configuration installed on each line.",
    "Inspección por cámaras y medición del cuerpo, hombro, base, boca y cuello de los envases. Las funciones disponibles dependen de la configuración instalada en cada línea."
  ],
  "A Lopes Glass apoia a rotina técnica dos equipamentos: acompanhamento de operação, leitura de resultados de inspeção, análise de ocorrências e orientação para ajustes de processo.": [
    "Lopes Glass supports day-to-day equipment operation, helps interpret inspection results, reviews incidents and provides guidance on process adjustments.",
    "Lopes Glass apoya la operación diaria de los equipos, la interpretación de resultados de inspección, el análisis de incidencias y la orientación sobre ajustes del proceso."
  ],
  "Treinamento técnico-operacional voltado à operação, interpretação de alarmes e resultados, identificação de defeitos e boas práticas para a rotina de inspeção.": [
    "Technical and operational training covers equipment operation, interpretation of alarms and results, defect identification and best practices for inspection routines.",
    "Formación técnica y operativa sobre el funcionamiento del equipo, la interpretación de alarmas y resultados, la identificación de defectos y las buenas prácticas de inspección."
  ],
  "Roift e EVO são marcas de seus respectivos fabricantes, citadas apenas para indicar os equipamentos com que a Lopes Glass trabalha.": [
    "Roift and EVO are trademarks of their respective manufacturers and identify equipment that Lopes Glass works with.",
    "Roift y EVO son marcas de sus respectivos fabricantes y se mencionan para identificar los equipos con los que trabaja Lopes Glass."
  ],
  "Falar pelo WhatsApp": [
    "Contact us on WhatsApp",
    "Contactar por WhatsApp"
  ],
  "/ Universidade Vidreira": [
    "/ Glass Academy",
    "/ Academia del Vidrio"
  ],
  "/ Consultoria em inspeção": [
    "/ Inspection consulting",
    "/ Consultoría en inspección"
  ],
  "/ Otimização de máquinas": [
    "/ Machine optimization",
    "/ Optimización de máquinas"
  ],
  "/ Equipamentos Emhart": [
    "/ Emhart equipment",
    "/ Equipos Emhart"
  ],
  "/ Máquinas Tiama": [
    "/ Tiama machines",
    "/ Máquinas Tiama"
  ],
  "/ Roift e EVO": [
    "/ Roift and EVO",
    "/ Roift y EVO"
  ]
};
  const idiomas = {
    'pt-BR': { rotulo: 'Idioma', bandeira: 'br', coluna: -1 },
    en: { rotulo: 'Language', bandeira: 'gb', coluna: 0 },
    es: { rotulo: 'Idioma', bandeira: 'es', coluna: 1 }
  };
  const chave = 'lopes-glass-idioma';
  const controle = document.querySelector('.idioma');
  const seletor = controle.querySelector('select');
  const bandeira = controle.querySelector('img');
  const rotulo = controle.querySelector('label');
  const textos = [];
  const atributos = [];
  const normalizar = texto => texto.trim().replace(/\s+/g, ' ');
  const traduzir = (texto, idioma) => traducoes[texto]?.[idioma.coluna] ?? texto;

  const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
  for (let no = walker.nextNode(); no; no = walker.nextNode()) {
    const original = no.nodeValue;
    if (!no.parentElement.closest('script, style, svg, .idioma') &&
        Object.hasOwn(traducoes, normalizar(original))) {
      textos.push([no, original]);
    }
  }

  const nomes = ['aria-label', 'alt', 'title', 'content'];
  document.querySelectorAll('[aria-label], img[alt], [title], meta[name="description"]').forEach(el => {
    nomes.forEach(nome => {
      const original = el.getAttribute(nome);
      if (Object.hasOwn(traducoes, original) && !el.matches('.pause')) {
        atributos.push([el, nome, original]);
      }
    });
  });

  function atualizarVideo() {
    const idioma = idiomas[seletor.value];
    document.querySelectorAll('[data-video] .pause').forEach(botao => {
      const pausado = botao.closest('[data-video]').classList.contains('paused');
      botao.setAttribute('aria-label', traduzir(pausado ? 'Reproduzir vídeo' : 'Pausar vídeo', idioma));
    });
  }

  function aplicarIdioma(codigo) {
    const idioma = idiomas[codigo];
    seletor.value = codigo;
    document.documentElement.lang = codigo;
    rotulo.textContent = idioma.rotulo;
    bandeira.src = `media/bandeira-${idioma.bandeira}.png`;
    textos.forEach(([no, original]) => {
      no.nodeValue = original.replace(original.trim(), traduzir(normalizar(original), idioma));
    });
    atributos.forEach(([el, nome, original]) => el.setAttribute(nome, traduzir(original, idioma)));
    const video = document.querySelector('#home-d video');
    const arquivo = codigo === 'pt-BR' ? 'video-inicial.mp4' : `video-inicial-${codigo}.mp4`;
    const origem = `media/${arquivo}`;
    if (video.getAttribute('src') !== origem) {
      const caixa = video.closest('[data-video]');
      video.autoplay = !video.closest('.home').hidden && !caixa.classList.contains('paused');
      video.src = origem;
    }
    atualizarVideo();
  }

  let salvo;
  try { salvo = localStorage.getItem(chave); } catch {}
  aplicarIdioma(Object.hasOwn(idiomas, salvo) ? salvo : 'pt-BR');
  seletor.addEventListener('change', () => {
    aplicarIdioma(seletor.value);
    try { localStorage.setItem(chave, seletor.value); } catch {}
  });
  document.querySelectorAll('[data-video] .pause').forEach(botao => {
    botao.addEventListener('click', atualizarVideo);
  });
  controle.hidden = false;
})();
