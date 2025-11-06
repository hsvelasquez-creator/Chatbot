const base_conocimiento = {
            "matemáticas": {
                "¿Qué es el álgebra?": "El álgebra es la rama de las matemáticas que estudia las estructuras, relaciones y cantidades usando letras y símbolos para representar números desconocidos.",
                "¿Cómo se resuelve una ecuación?": "Para resolver una ecuación, debes despejar la variable (la letra) realizando las mismas operaciones en ambos lados de la ecuación hasta que la variable quede sola.",
                "¿Qué es una función?": "Una función es una relación entre dos conjuntos donde cada elemento del primer conjunto se relaciona con exactamente un elemento del segundo conjunto.",
                "¿Para qué sirve la geometría?": "La geometría sirve para estudiar formas, tamaños, posiciones y propiedades del espacio. Es útil en arquitectura, diseño, arte y ingeniería.",
                "¿Qué son los números primos?": "Los números primos son números naturales mayores que 1 que solo son divisibles por 1 y por sí mismos. Ejemplo: 2, 3, 5, 7, 11, 13..."
            },
            "ciencias": {
                "¿Qué es la fotosíntesis?": "La fotosíntesis es el proceso por el cual las plantas convierten la luz solar, agua y dióxido de carbono en glucosa (azúcar) y oxígeno.",
                "¿Qué es el ADN?": "El ADN es como el 'manual de instrucciones' de todos los seres vivos. Contiene toda la información genética que determina nuestras características.",
                "¿Cómo funciona la gravedad?": "La gravedad es una fuerza invisible que atrae todos los objetos entre sí. Cuanto más masivo es un objeto, mayor es su atracción.",
                "¿Qué son los átomos?": "Los átomos son las partículas más pequeñas de la materia. Todo lo que nos rodea está hecho de átomos.",
                "¿Por qué el cielo es azul?": "El cielo es azul porque la luz azul se dispersa más que otros colores al entrar en la atmósfera."
            },
            "historia": {
                "¿Cuándo comenzó la Primera Guerra Mundial?": "La Primera Guerra Mundial comenzó en 1914 y terminó en 1918.",
                "¿Quién fue Simón Bolívar?": "Simón Bolívar fue un líder militar y político venezolano conocido como 'El Libertador'.",
                "¿Qué fue la Revolución Industrial?": "Fue un periodo de grandes cambios económicos y sociales (siglos XVIII-XIX) con la invención de máquinas.",
                "¿Cuándo llegó Colón a América?": "Cristóbal Colón llegó a América el 12 de octubre de 1492.",
                "¿Qué fueron las cruzadas?": "Fueron guerras religiosas en la Edad Media entre cristianos y musulmanes por Tierra Santa."
            },
            "literatura": {
                "¿Quién escribió Don Quijote?": "Miguel de Cervantes escribió 'Don Quijote de la Mancha'.",
                "¿Qué es una metáfora?": "Una metáfora es una figura retórica que consiste en identificar un término real con uno imaginario.",
                "¿Quién fue Shakespeare?": "William Shakespeare fue un dramaturgo y poeta inglés, autor de 'Romeo y Julieta' y 'Hamlet'.",
                "¿Qué es el modernismo?": "El modernismo fue un movimiento literario y artístico de finales del siglo XIX.",
                "¿Qué son los géneros literarios?": "Son formas de clasificar las obras: épico, lírico y dramático."
            }
        };

        const respuestas_saludo = [
            "¡Hola! 😊 Soy tu chatbot escolar. ¿En qué materia te puedo ayudar?",
            "¡Buenos días! 🌟 Puedo responder sobre matemáticas, ciencias, historia y literatura.",
            "¡Hola! 👋 ¿Qué te gustaría aprender hoy?"
        ];

        const respuestas_despedida = [
            "¡Hasta pronto! 👋 Sigue aprendiendo.",
            "¡Nos vemos! 😊",
            "¡Adiós! 🌟 Que tengas un gran día."
        ];


        // --- FUNCIONES DE UTILIDAD Y LÓGICA DEL CHATBOT ---

        /**
         * Limpia y normaliza el texto (minúsculas, elimina puntuación, espacios).
         * @param {string} texto - El texto a limpiar.
         * @returns {string} El texto limpio.
         */
        function limpiarTexto(texto) {
            if (!texto) return '';
            let limpio = texto.toLowerCase();
            // Elimina la mayoría de la puntuación, manteniendo espacios y caracteres acentuados/ñ.
            limpio = limpio.replace(/[^a-záéíóúüñ\s¿?]/g, ' ');
            // Reemplaza múltiples espacios con uno solo y trim.
            return limpio.replace(/\s+/g, ' ').trim();
        }

        /**
         * Tokeniza el texto (divide en palabras).
         * @param {string} texto - El texto a tokenizar.
         * @returns {string[]} Array de palabras.
         */
        function tokenizarTexto(texto) {
            return limpiarTexto(texto).split(' ').filter(word => word.length > 0);
        }

        /**
         * Detecta si la pregunta contiene un saludo.
         * @param {string} pregunta - La pregunta del usuario.
         * @returns {boolean} True si es un saludo.
         */
        function detectarSaludo(pregunta) {
            const saludos = ['hola', 'buenos días', 'buenas tardes', 'buenas noches', 'saludos', 'qué tal', 'hey'];
            const textoLimpio = limpiarTexto(pregunta);
            return saludos.some(saludo => textoLimpio.includes(saludo));
        }

        /**
         * Detecta si la pregunta contiene una despedida.
         * @param {string} pregunta - La pregunta del usuario.
         * @returns {boolean} True si es una despedida.
         */
        function detectarDespedida(pregunta) {
            const despedidas = ['adiós', 'hasta luego', 'nos vemos', 'chau', 'bye', 'salir', 'terminar'];
            const textoLimpio = limpiarTexto(pregunta);
            return despedidas.some(despedida => textoLimpio.includes(despedida));
        }

        /**
         * Calcula la similitud entre dos textos usando el Índice de Jaccard (superposición de palabras).
         * @param {string} texto1 - Primer texto.
         * @param {string} texto2 - Segundo texto.
         * @returns {number} Puntuación de similitud (0 a 1).
         */
        function calcularSimilitud(texto1, texto2) {
            const tokens1 = new Set(tokenizarTexto(texto1));
            const tokens2 = new Set(tokenizarTexto(texto2));

            if (tokens1.size === 0 || tokens2.size === 0) return 0;

            let interseccion = 0;
            for (const token of tokens1) {
                if (tokens2.has(token)) {
                    interseccion++;
                }
            }

            const union = tokens1.size + tokens2.size - interseccion;
            return interseccion / union;
        }

        /**
         * Encuentra la mejor respuesta en la base de conocimiento.
         * @param {string} preguntaUsuario - La pregunta del usuario.
         * @returns {string} La respuesta del chatbot.
         */
        function encontrarMejorRespuesta(preguntaUsuario) {
            // 1. Detección de Saludos y Despedidas
            if (detectarSaludo(preguntaUsuario)) {
                return randomChoice(respuestas_saludo);
            }
            if (detectarDespedida(preguntaUsuario)) {
                return randomChoice(respuestas_despedida);
            }

            // 2. Búsqueda de la mejor coincidencia en la Base de Conocimiento
            let mejorRespuesta = "";
            let mejorPuntuacion = 0;
            let materiaEncontrada = "";

            const preguntaLimpia = limpiarTexto(preguntaUsuario);

            for (const materia in base_conocimiento) {
                const preguntas = base_conocimiento[materia];
                for (const preguntaBase in preguntas) {
                    const respuesta = preguntas[preguntaBase];
                    const puntuacion = calcularSimilitud(preguntaLimpia, limpiarTexto(preguntaBase));

                    if (puntuacion > mejorPuntuacion) {
                        mejorPuntuacion = puntuacion;
                        mejorRespuesta = respuesta;
                        materiaEncontrada = materia;
                    }
                }
            }

            // 3. Devolver la respuesta
            const umbralSimilitud = 0.2; // Umbral para considerar una respuesta relevante
            if (mejorPuntuacion > umbralSimilitud) {
                const materiaTitle = materiaEncontrada.charAt(0).toUpperCase() + materiaEncontrada.slice(1);
                return `📚 [${materiaTitle}] ${mejorRespuesta}`;
            } else {
                return randomChoice([
                    "🤔 No estoy seguro, ¿puedes reformular la pregunta?",
                    "🔍 Intenta preguntarme sobre matemáticas, ciencias, historia o literatura.",
                    "❓ Hmm, no tengo esa información.",
                    "Disculpa, esa pregunta está fuera de mi base de conocimiento actual. ¡Solo sé de temas escolares!"
                ]);
            }
        }

        /**
         * Función auxiliar para elegir un elemento aleatorio de un array.
         * @param {Array} arr - El array de opciones.
         * @returns {*} Un elemento aleatorio del array.
         */
        function randomChoice(arr) {
            return arr[Math.floor(Math.random() * arr.length)];
        }


        // --- FUNCIONES DE INTERFAZ (DOM) ---

        const chatWindow = document.getElementById('chat-window');
        const messagesContainer = document.getElementById('messages-container');
        const userInput = document.getElementById('user-input');

        /**
         * Alterna la visibilidad de la ventana del chatbot.
         */
        function toggleChat() {
            chatWindow.classList.toggle('hidden');
            const button = document.getElementById('chat-toggle-btn');
            const isHidden = chatWindow.classList.contains('hidden');
            button.title = isHidden ? 'Abrir ChatBot' : 'Cerrar ChatBot';

            // Enfocar la entrada si se abre
            if (!isHidden) {
                userInput.focus();
                scrollToBottom();
            }
        }

        /**
         * Crea y añade un nuevo mensaje al contenedor.
         * @param {string} text - El contenido del mensaje.
         * @param {('user'|'bot')} sender - El remitente del mensaje.
         */
        function addMessage(text, sender) {
            const wrapper = document.createElement('div');
            const messageBubble = document.createElement('div');

            // Configurar el contenedor principal (alineación)
            wrapper.className = `flex ${sender === 'user' ? 'justify-end' : 'justify-start'}`;

            // Configurar la burbuja del mensaje (estilo)
            messageBubble.className = `p-3 rounded-xl max-w-xs shadow-sm text-sm ${
                sender === 'user'
                    ? 'bg-user-message rounded-br-none'
                    : 'bg-bot-message rounded-tl-none'
            }`;

            messageBubble.textContent = text;
            wrapper.appendChild(messageBubble);
            messagesContainer.appendChild(wrapper);

            scrollToBottom();
        }

        /**
         * Desplaza el contenedor de mensajes hasta el final.
         */
        function scrollToBottom() {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }

        /**
         * Envía el mensaje del usuario y obtiene la respuesta del bot.
         */
        function sendMessage() {
            const text = userInput.value.trim();
            if (text === "") return;

            // 1. Mostrar mensaje del usuario
            addMessage(text, 'user');
            userInput.value = '';
            userInput.disabled = true; // Deshabilitar mientras el bot "piensa"

            // 2. Obtener respuesta del bot (simulando un pequeño retraso)
            setTimeout(() => {
                const respuesta = encontrarMejorRespuesta(text);
                addMessage(respuesta, 'bot');
                userInput.disabled = false;
                userInput.focus();
            }, 500); // 500ms de retraso simulado
        }

        // Inicializar: Asegurarse de que el chat está cerrado al cargar la página
        window.onload = function() {
            // No hacemos nada, ya está oculto con la clase 'hidden' y esperamos el toggle.
            // Si el usuario quiere el saludo inicial, se agregó directamente al HTML.
        };