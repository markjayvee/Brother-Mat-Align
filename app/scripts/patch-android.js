// Adds camera permissions to the generated Android manifest (needed for getUserMedia)
const fs = require('fs');
const p = 'android/app/src/main/AndroidManifest.xml';
let x = fs.readFileSync(p, 'utf8');
const add = [
  '<uses-permission android:name="android.permission.CAMERA" />',
  '<uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />',
  '<uses-feature android:name="android.hardware.camera" android:required="false" />',
  '<uses-feature android:name="android.hardware.camera.autofocus" android:required="false" />'
].filter(l => !x.includes(l.match(/android:name="([^"]+)"/)[1]));
if (add.length) x = x.replace('</manifest>', '    ' + add.join('\n    ') + '\n</manifest>');
fs.writeFileSync(p, x);
console.log('Manifest patched');
