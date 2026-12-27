# Proyecto Pisito para Android

El instalador es `dist/Proyecto-Pisito.apk`. Cópialo al teléfono y ábrelo desde Archivos. Android puede pedir permiso al gestor de archivos para instalar esta aplicación. El juego admite Android 7.0 o posterior con una versión actualizada de Android System WebView.

El juego se abre en horizontal, incluye sus recursos y funciona sin conexión. La partida reside en el almacenamiento local de la aplicación. Para conservarla, instala las actualizaciones encima de la versión anterior. Desinstalar la aplicación o borrar sus datos elimina la partida.

## Compilar en Windows

Desde la raíz del proyecto, con PowerShell 5.1 o posterior, `curl.exe` y un JDK 17 o posterior en el PATH o en `JAVA_HOME`, ejecuta

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\build-android.ps1
```

También puedes usar `npm run android`. El script toma todos los archivos de `web/`, con `index.html` como entrada e `icon.png` como icono de 192 × 192 píxeles. La primera compilación descarga la plataforma 35 y Build Tools 35.0.0 del SDK de Android desde Google. Los comprueba con SHA-256 y guarda los archivos en `%LOCALAPPDATA%\ProyectoPisito\sdk`. Las siguientes compilaciones pueden hacerse sin conexión.

Para publicar una actualización, aumenta el código de versión con un comando como este

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\build-android.ps1 -VersionCode 2 -VersionName 0.1.1
```

El identificador de instalación es `es.pisito.aventura`. El script genera una clave de firma local en `%LOCALAPPDATA%\ProyectoPisito\signing\aventura.p12`. Windows protege la contraseña en `password.dpapi` con las credenciales de este usuario. Para mantener la firma de las actualizaciones, conserva ambos archivos y el perfil de Windows. Si vas a cambiar de ordenador, prepara una copia privada y recuperable de la clave y su contraseña antes de perder el acceso a ese perfil. Distribuye solo el APK.

Antes de reemplazar el APK de salida, el script comprueba la alineación, la firma, la ausencia de permisos y la coincidencia SHA-256 de cada archivo de `web/` con su copia empaquetada.

## Integración

La actividad entrega los recursos del APK a WebView bajo el origen local `https://appassets.androidplatform.net/`. El manifiesto no solicita permisos. La actividad bloquea la navegación externa y el acceso a archivos del teléfono.

Al pulsar Atrás, Android llama a `window.gameBack()`. Cuando el juego devuelve `false` o carece de ese manejador, dos pulsaciones en dos segundos cierran la aplicación. Los eventos `gamepause` y `gameresume` de `window` permiten silenciar y reanudar la música cuando la aplicación pasa a segundo plano y vuelve al frente.
