# Ajazz AK820MAX Offline WebHID Server

This is a **100% offline, turnkey, fully transparent proxy server** for configuring the Ajazz AK820MAX (and potentially other Ajazz WebHID keyboards).

Since the official manufacturer's page (`https://ajazz.driveall.cn/`) is often unreliable or inaccessible, this project aims to create a permanent local cache. Once you download the dependencies (which are safely stored in `www/`), you never need an internet connection again to change your macros, custom keys, or RGB lights.

## How it works

The server runs locally on Node.js using `express` and `axios`. It mimics the official driveall servers, but forces them to drop all `gzip` compression and rewrites their Javascript bundles on-the-fly to ensure that every single HTTP request points back to `http://localhost:8080`.

It intercepts the communication cleanly without dropping WebHID buffers and natively handles the 404 translation issues (`es.json`) that can cause the official app to white-screen.

## Usage

1. Make sure you have [Node.js](https://nodejs.org/) installed on your computer.
2. Ensure your keyboard is plugged in with the USB cable and the **switch is set to USB mode**.
3. Double-click the `ajazz_offline.bat` file.
4. It will install the dependencies locally, start the proxy server, and your browser should automatically navigate to `http://localhost:8080`.
5. Follow the UI to configure your keyboard.

> **Note:** The first time you run this, make sure you have internet access. The script will automatically scrape and download all the UI imagery, configuration files, and JS assets you encounter into the `www/` folder so it acts as an offline archive forever.

## Troubleshooting

- **Command 0x10 / 0x23 Timeout (`命令0x23响应超时`)**: If the Web UI gets stuck loading or your changes don't apply, it's a hardware-level WebHID lock. This happens when you switch tabs too fast or the controller chip stalls. Simply unplug the keyboard USB cable, wait 3 seconds, and plug it back in. Refresh the page (`Ctrl + F5`) and it will connect.
- **Lost Keys / Weird Mapping**: If you accidentally unbind a key (like the "N" key), press and hold `FN + ESC` for 3 to 5 seconds to factory-reset the hardware layout.

## Tech Stack

- Express
- Axios
- CORS
