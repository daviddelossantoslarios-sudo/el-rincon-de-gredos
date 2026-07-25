# PRD — Web El Rincón de Gredos
### Casa Rural · Navaluenga, Ávila (Sierra de Gredos)

---

## 1. Resumen ejecutivo

Construir una web de presentación (escaparate de marca) para la Casa Rural **El Rincón de Gredos**, 6 habitaciones en Navaluenga (Ávila), gestionada personalmente por su propietaria, **Laura Sánchez**. La web no gestiona reservas ni pagos: su función es transmitir la identidad del alojamiento y dirigir al visitante hacia WhatsApp (contacto directo) o hacia Booking/Airbnb (reserva real). Se construye sobre WordPress para que Laura pueda mantener textos y fotos sin depender de un desarrollador.

---

## 2. Contexto del negocio

- **Propietaria:** Laura Sánchez, 52 años. Autónoma, gestiona el alojamiento completamente sola.
- **Situación actual:** atiende consultas por WhatsApp a cualquier hora, gestiona reservas entre una libreta y Booking (no siempre coinciden), no tiene web propia.
- **Restricción clave de comportamiento:** Laura ya abandonó una app de reservas anterior por ser "demasiado compleja". Cualquier herramienta o panel que deba usar tiene que ser mínimo y a prueba de fricción.
- **Identidad de marca:** definida en [Brand_Book.md](Brand_Book.md) — paleta de piedra/madera/montaña, tipografía Fraunces + Karla, tono cercano y en primera persona, fotografía de luz natural y textura.

---

## 3. Objetivos y alcance

### Objetivo principal
Que un visitante llegue a la web, entienda en segundos qué es y dónde está el alojamiento, y **actúe**: contacte por WhatsApp o continúe la reserva en Booking/Airbnb.

### Dentro de alcance
- Diseño y maquetación de la web en WordPress, aplicando la identidad de [Brand_Book.md](Brand_Book.md).
- Redacción de todos los textos (copy) siguiendo el tono de voz de marca.
- Estructura de 4 páginas (ver sección 5).
- Botón de WhatsApp, mapa de ubicación, sección de reseñas/testimonios.
- Páginas legales básicas (aviso legal, privacidad, cookies).
- Configuración para que Laura pueda editar texto e imágenes de cada sección sin tocar estructura ni código.

### Fuera de alcance
- Motor de reservas propio, calendario de disponibilidad o cobro de señal integrado en la web.
- Contratación de dominio y hosting (se asume que se resuelve aparte, fuera de este PRD).
- Traducción a otros idiomas (versión solo en español).
- Blog o sistema de contenidos recurrente.
- Sincronización con Booking/Airbnb (iCal, PMS, etc.) — la web solo enlaza a esas plataformas, no las integra.
- Fotografía/vídeo profesional real (se usa el banco de imágenes ya generado en `Imagenes/`).

---

## 4. Usuario objetivo

Parejas y familias (30-55 años) que buscan una escapada de naturaleza con carácter en Sierra de Gredos — no turismo masificado, no glamping genérico — y valoran tanto la autenticidad del alojamiento como poder contactar directamente con la propietaria.

---

## 5. Arquitectura de información

Web multi-página ligera (4 páginas). Se descarta una landing de una sola página porque el contenido real (6 habitaciones + entorno + contacto) la haría excesivamente larga y mezclaría mensajes distintos; se descarta una página individual por habitación porque no aporta valor de reserva (esta se completa en Booking/Airbnb) y añadiría mantenimiento innecesario para Laura.

| Página | Contenido |
|---|---|
| **Inicio** | Hero con foto de fachada/entorno + frase de marca, presentación breve de la casa rural, aviso de las 6 habitaciones con enlace a la página de Habitaciones, extracto de reseñas, CTA a WhatsApp y a Booking/Airbnb, mapa de ubicación. |
| **Habitaciones** | Las 6 habitaciones presentadas como tarjetas/secciones (foto + nombre + descripción breve + características), sin URL individual por habitación. CTA de reserva por habitación hacia Booking/Airbnb. |
| **El Entorno** | Sierra de Gredos, Navaluenga, naturaleza y actividades cercanas (senderismo, pueblos, gastronomía). Refuerza el argumento de "autenticidad + desconexión" del Brand Book. |
| **Contacto** | Botón de WhatsApp destacado, formulario de contacto simple (nombre, email, mensaje), mapa de ubicación, enlaces a Booking/Airbnb. |

**Footer (todas las páginas):** logo, enlaces a Aviso Legal / Privacidad / Cookies, WhatsApp, redes sociales si existen.

---

## 6. Requisitos funcionales

- **Botón de WhatsApp** visible de forma persistente (o al menos en Inicio y Contacto), con mensaje predefinido.
- **Mapa de ubicación** embebido (Google Maps) en Inicio y/o Contacto, mostrando Navaluenga, Ávila.
- **Sección de reseñas/testimonios**, con contenido inicial extraído o inspirado en opiniones reales de Booking/Airbnb.
- **Enlaces de reserva** hacia Booking y/o Airbnb, claramente diferenciados del botón de WhatsApp.
- **Formulario de contacto** básico en la página de Contacto.
- **Páginas legales**: Aviso Legal, Política de Privacidad y Política de Cookies (obligatorias en España al usar formulario y mapa embebido de terceros).
- **Panel de edición para Laura**: debe poder cambiar texto e imágenes de cada sección sin acceso a código ni a la estructura de bloques (bloques bloqueados / editor simplificado).

---

## 7. Requisitos no funcionales

- **Plataforma:** WordPress, con tema y bloques configurados para edición mínima y a prueba de errores (coherente con la aversión de Laura a herramientas complejas).
- **Idioma:** solo español.
- **Responsive:** la web debe funcionar correctamente en móvil, ya que gran parte de las consultas de Laura llegan hoy por WhatsApp/móvil.
- **Identidad visual:** debe seguir estrictamente la paleta, tipografía, tono y estilo fotográfico definidos en [Brand_Book.md](Brand_Book.md).
- **Rendimiento:** imágenes optimizadas (el banco actual en `Imagenes/` pesa 2.5-10MB por archivo y debe comprimirse antes de publicar).

---

## 8. Contenido a producir

Todo el copy se redacta desde cero como parte de este proyecto, siguiendo el tono de voz del Brand Book (primera persona, frases cortas y sensoriales, honesto y no vendedor). Incluye:
- Textos de Inicio (hero, presentación, CTAs).
- Descripción de cada una de las 6 habitaciones.
- Textos de El Entorno (Sierra de Gredos, Navaluenga, actividades).
- Textos de Contacto.
- Aviso Legal, Privacidad y Cookies (plantilla legal estándar adaptada al negocio).

---

## 9. Plazos y criterio de éxito

- **Plazo:** sin fecha fija — proyecto de práctica/aprendizaje, sin presión de lanzamiento real.
- **Criterio de éxito:** no se define un criterio formal (ni métricas de tráfico ni de autonomía de edición) por tratarse de un proyecto de práctica.

---

## 10. Supuestos y riesgos

- Se asume que el banco de imágenes actual (`Imagenes/`) es suficiente para lanzar; no hay sesión de fotos profesional prevista en este alcance.
- Se asume que Laura tendrá cuentas activas en Booking y/o Airbnb a las que enlazar (no confirmado explícitamente, a validar antes de construir los CTAs de reserva).
- Dominio y hosting quedan fuera de este PRD — habrá que resolverlos antes de publicar la web en producción.
- Riesgo de fricción futura: si el tema de WordPress elegido no restringe bien los bloques editables, Laura podría enfrentarse a la misma complejidad que le hizo abandonar su herramienta anterior. La elección de tema/plugin debe priorizar simplicidad sobre flexibilidad.
