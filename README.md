# Ajazz AK820MAX Offline WebHID Server / Servidor Offline WebHID

_(Scroll down for English version)_

## 🇪🇸 Español

Este es un servidor proxy **100% offline, "llave en mano" y transparente** para configurar el teclado magnético Ajazz AK820MAX (y potencialmente otros teclados Ajazz con WebHID).

### ¿Por qué existe este proyecto?

1. **No existe software tradicional:** Increíblemente, Ajazz no provee un software oficial instalable (ej. un `.exe`) para este modelo específico. La única manera de configurar macros, luces (RGB) o remapear teclas es a través de una aplicación web (SPA) en `https://ajazz.driveall.cn/`.
2. **Inestabilidad del Servidor Oficial:** La página web oficial sufre de problemas de servidores y fallos críticos en la memoria caché del navegador (`localStorage`). Al fallar, la web muestra una **pantalla blanca permanente** que no se soluciona ni recargando la página.
3. No es justo ni normal que un usuario promedio tenga que lidiar con borrar la memoria caché o reescribir protocolos solo para poder cambiar el color de su teclado.

Al ejecutar este servidor local, creas una copia permanente e independiente en tu propio disco duro. Una vez que descargas los recursos (guardados en `www/`), **junto con las soluciones a la pantalla en blanco**, no volverás a necesitar conexión a internet para usar tu hardware.

### Cómo usarlo

1. Asegúrate de tener instalado [Node.js](https://nodejs.org/) en tu PC.
2. Conecta tu teclado con el cable USB y **asegúrate de que el interruptor físico trasero esté en modo USB** (Cableado). En modo inalámbrico el software no funciona.
3. Haz doble clic en el archivo `ajazz_offline.bat`.
4. El script instalará las dependencias necesarias, iniciará el servidor proxy en segundo plano y abrirá `http://localhost:8080`.
5. ¡Configura tu teclado con total normalidad!

### Solución de Problemas Comunes

- **Pantalla Naranja Infinita o Error `命令0x23响应超时` (Timeout 0x10 / 0x23)**: Esto no es un error de red, es el procesador físico de tu teclado colgándose porque se le envían comandos muy rápido o porque hay dos pestañas peleando por el mismo puerto USB. **Solución:** Desconecta el cable USB del teclado, espera 3 segundos y vuélvelo a conectar. Presiona `Ctrl + F5` en el navegador.
- **Teclas Desconfiguradas (e.g. la letra 'N' deja de funcionar)**: Si el firmware se "glitchea", presiona y mantén **`FN + ESC`** (o `FN + Barra Espaciadora`) por 3 a 5 segundos hasta que el teclado parpadee. Esto fuerza un reseteo de fábrica de las teclas.

---

## 🇺🇸 English

This is a **100% offline, turnkey, fully transparent proxy server** for configuring the magnetic Ajazz AK820MAX (and potentially other WebHID Ajazz keyboards).

### Why does this exist?

1. **No traditional software available:** Unbelievably, Ajazz does not provide an official offline installer (e.g., an `.exe`) for this specific model. The _only_ way to configure macros, RGB lights, or key remaps is via a web application at `https://ajazz.driveall.cn/`.
2. **Server and Cache Instability:** The official webpage frequently goes down or corrupts the browser's `localStorage` state. When this happens, the web app triggers a **permanent white screen of death** that cannot be fixed by simply refreshing the page.
3. It is completely unreasonable for a standard end-user to have to dig into Developer Tools to clear memory caches just to change their keyboard's LED color.

By running this local server, you create a permanent, independent cache on your own hard drive. Once you download the dependencies (stored in `www/`), **along with our automated fixes for the blank screen bug**, you will never need an internet connection again to configure your hardware.

### How to use

1. Make sure you have [Node.js](https://nodejs.org/) installed on your computer.
2. Ensure your keyboard is plugged in using the USB cable and the **bottom switch is set to USB mode** (Wired). Web configurators fail in wireless mode.
3. Double-click the `ajazz_offline.bat` file.
4. It will install the local dependencies, start the proxy server, and your browser will automatically navigate to `http://localhost:8080`.
5. Follow the UI to configure your keyboard locally!

### Troubleshooting

- **Infinite Orange Loading Bar or `命令0x23响应超时` (Timeout 0x10 / 0x23)**: This is not a network error; it's a hardware fault where the keyboard's internal microchip stalls because it received commands too fast or multiple browser tabs are fighting for USB access. **Solution:** Unplug the keyboard's USB cable, wait 3 seconds, and plug it back in. Press `Ctrl + F5` strictly on a single browser tab.
- **Keys Stopped Working (e.g. 'N' key broken)**: If the hardware gets glitched, press and hold **`FN + ESC`** (or `FN + Spacebar`) for 3 to 5 seconds until the lights blink. This applies a physical factory reset to your layout.

### Disclaimer regarding Logos and Assets

This repository acts as an offline caching utility for hardware that users legally own. Logos, images, and Javascript payloads belong to Ajazz/DriveAll and are cached purely for interoperability and to maintain device functionality.
