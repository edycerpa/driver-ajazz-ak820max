# Ajazz AK820MAX Offline WebHID Server / Servidor Offline WebHID

_(Scroll down for English version)_

## 🇪🇸 Español

Este es un servidor proxy **100% offline, "llave en mano" y transparente** para configurar el teclado magnético Ajazz AK820MAX (y potencialmente otros teclados Ajazz con WebHID).

### ¿Por qué existe este proyecto?

1. **No existe software tradicional:** Increíblemente, Ajazz no provee un software oficial instalable (ej. un `.exe`) para este modelo específico. La única manera de configurar macros, luces (RGB) o remapear teclas es a través de una aplicación web (SPA) en `https://ajazz.driveall.cn/`.
2. **Inestabilidad del Servidor Oficial:** La página web oficial sufre de problemas de servidores y fallos críticos en la memoria caché del navegador (`localStorage`). Al fallar, la web muestra una **pantalla blanca permanente** que no se soluciona ni recargando la página.
3. No es justo ni normal que un usuario promedio tenga que lidiar con borrar la memoria caché o reescribir protocolos solo para poder cambiar el color de su teclado.

Al ejecutar este servidor local, creas una copia permanente e independiente en tu propio disco duro. Una vez que descargas los recursos (guardados en `www/`), **junto con las soluciones a la pantalla en blanco**, no volverás a necesitar conexión a internet para usar tu hardware.

### Cómo usarlo (Para principiantes sin experiencia en código)

1. **Descarga Node.js:** Ve a [https://nodejs.org/](https://nodejs.org/), dale clic al botón verde que dice "LTS" (Recomendado para la mayoría) y descarga el instalador. Al abrirlo, dale "Siguiente" a todo hasta que termine. Node es el programa que permite que nuestra solución funcione.
2. **Prepara tu Teclado:** Conecta tu teclado a la computadora con su cable USB. Luego, revisa la parte de atrás del teclado y **asegúrate de que el interruptor físico esté en la posición del medio o en el ícono de cable USB**. El software no funciona si lo tienes por Bluetooth o antena 2.4G.
3. Descomprime esta carpeta y busca el archivo llamado **`ajazz_offline.bat`**. Haz doble clic en él.
4. Puede que la primera vez Windows te diga "Protección de Windows" (SmartScreen). Dale a "Más información" y luego "Ejecutar de todas formas".
5. Se abrirá una ventana negra que descargará unos archivos muy rápidamente en automático y luego tu navegador de internet se abrirá solo en la dirección `http://localhost:8080`.
6. ¡Configura tu teclado con total normalidad!

> **Nota importante:** La primera vez que abras la página, asegúrate de tener internet en tu casa. La página descargará y guardará permanentemente de forma silenciosa cada imagen, configuración y menú en tu computadora. A partir de esa vez, ya nunca más en la vida vas a necesitar internet para que funcione este software.

### Solución de Problemas Comunes

- **Pantalla Blanca con pequeña barra naranja congelada o Error `命令0x23响应超时` (Timeout 0x10 / 0x23)**: Esto no es un error de red ni culpa del software, es tu teclado saturándose ("trabándose") porque se le envían comandos muy rápido. **Solución:** Desconecta el cable USB del teclado, espera 3 segundos y vuélvelo a conectar. Ve a tu navegador y presiona a la vez las teclas `Ctrl` + `F5`.
- **Teclas Desconfiguradas (e.g. la letra 'N' deja de funcionar)**: Si cambiaste algo grave, simplemente presiona y mantén juntas las teclas **`FN` + `ESC`** de tu teclado físico por unos 5 segundos hasta que veas que sus luces parpadean. Esto lo formatea y lo regresa de fábrica.

---

## 🇺🇸 English

This is a **100% offline, turnkey, fully transparent proxy server** for configuring the magnetic Ajazz AK820MAX (and potentially other WebHID Ajazz keyboards).

### Why does this exist?

1. **No traditional software available:** Unbelievably, Ajazz does not provide an official offline installer (e.g., an `.exe`) for this specific model. The _only_ way to configure macros, RGB lights, or key remaps is via a web application at `https://ajazz.driveall.cn/`.
2. **Server and Cache Instability:** The official webpage frequently goes down or corrupts the browser's `localStorage` state. When this happens, the web app triggers a **permanent white screen of death** that cannot be fixed by simply refreshing the page.
3. It is completely unreasonable for a standard end-user to have to dig into Developer Tools to clear memory caches just to change their keyboard's LED color.

By running this local server, you create a permanent, independent cache on your own hard drive. Once you download the dependencies (stored in `www/`), **along with our automated fixes for the blank screen bug**, you will never need an internet connection again to configure your hardware.

### How to use (For Beginners)

1. **Download Node.js:** Go to [https://nodejs.org/](https://nodejs.org/), click the big green "LTS" button and download the installer. Run it and keep clicking "Next" until it finishes. This just installs the engine we need to run our offline fix.
2. **Prep your keyboard:** Plug your keyboard into the PC with the USB cable. Turn it around and **make sure the physical switch on the back is set to Wired/USB mode**. The web software does not work if it's set to Bluetooth or wireless.
3. Extract this folder somewhere and double-click the file named **`ajazz_offline.bat`**.
4. If Windows SmartScreen complains with a blue box, click "More info" and "Run anyway".
5. A black terminal window will pop up to install some tiny required files automatically, and your web browser will open `http://localhost:8080`.
6. Follow the UI to configure your keyboard locally!

> **Important Note:** Make sure you are connected to the internet the very first time you do this. The software will silently download and permanently cache every image and configuration payload locally. From then on, you never need to connect to the internet again to run this.

### Troubleshooting

- **White screen with frozen tiny orange loading bar or `命令0x23响应超时` (Timeout 0x10 / 0x23)**: This is not a network error; it's a hardware fault where the keyboard's internal microchip stalls because it received commands too fast. **Solution:** Unplug the keyboard's USB cable, wait 3 seconds, and plug it back in. Press `Ctrl + F5` on your web browser.
- **Teclas Stopped Working (e.g. 'N' key broken)**: If the hardware gets glitched, press and hold **`FN + ESC`** for 3 to 5 seconds until the lights blink. This applies a physical factory reset to your layout.

### Disclaimer regarding Logos and Assets

This repository acts as an offline caching utility for hardware that users legally own. Logos, images, and Javascript payloads belong to Ajazz/DriveAll and are cached purely for interoperability and to maintain device functionality.
