import iframeUrl from './iframe.js';

console.log('iframe.js url:', iframeUrl);

const html = `<!DOCTYPE html>
<html lang="en"
    <head>
        <meta charset="utf-8" />
        <script defer src="${iframeUrl}"></script>
    </head>
    <body>
        Not working :(
    <body>
</html>`;

const iframeBlob = new Blob([html], { type: 'text/html' });
const iframe = document.createElement('iframe');
iframe.sandbox = 'allow-scripts';
iframe.src = URL.createObjectURL(iframeBlob);

document.body.appendChild(iframe);
